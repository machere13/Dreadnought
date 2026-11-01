param([Parameter(Mandatory=$true)][string]$Config)
$ErrorActionPreference = 'Stop'
$settings = Get-Content -LiteralPath $Config -Raw -Encoding UTF8 | ConvertFrom-Json
$helperStarted = [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()
$nativeSource = @'
using System;
using System.Text;
using System.Threading;
using System.ComponentModel;
using System.Runtime.InteropServices;
using System.Collections.Generic;
public static class ActorJob {
 [StructLayout(LayoutKind.Sequential)] struct RMTime {public uint low,high;}
 [StructLayout(LayoutKind.Sequential)] struct RMUnique {public uint pid;public RMTime started;}
 [StructLayout(LayoutKind.Sequential,CharSet=CharSet.Unicode)] struct RMInfo {
  public RMUnique process;
  [MarshalAs(UnmanagedType.ByValTStr,SizeConst=256)] public string name;
  [MarshalAs(UnmanagedType.ByValTStr,SizeConst=64)] public string service;
  public uint type,status,session;[MarshalAs(UnmanagedType.Bool)] public bool restartable;
 }
 [DllImport("rstrtmgr.dll",CharSet=CharSet.Unicode)] static extern int RmStartSession(out uint session,uint flags,StringBuilder key);
 [DllImport("rstrtmgr.dll",CharSet=CharSet.Unicode)] static extern int RmRegisterResources(uint session,uint count,string[] files,uint apps,IntPtr processes,uint services,IntPtr serviceNames);
 [DllImport("rstrtmgr.dll")] static extern int RmGetList(uint session,out uint needed,ref uint count,[In,Out] RMInfo[] info,ref uint reasons);
 [DllImport("rstrtmgr.dll")] static extern int RmEndSession(uint session);
 static string LockOwners(string profile){
  if(profile==null||!System.IO.Directory.Exists(profile))return "No remaining profile";
  var files=System.IO.Directory.GetFiles(profile,"*",System.IO.SearchOption.AllDirectories);
  uint session;int error=RmStartSession(out session,0,new StringBuilder(33));if(error!=0)return "RmStartSession "+error;
  try{error=RmRegisterResources(session,(uint)files.Length,files,0,IntPtr.Zero,0,IntPtr.Zero);if(error!=0)return "RmRegisterResources "+error;
   uint needed,count=0,reasons=0;error=RmGetList(session,out needed,ref count,null,ref reasons);
   if(error==0)return "No locking owners reported";if(error!=234)return "RmGetList "+error;
   var info=new RMInfo[needed];count=needed;error=RmGetList(session,out needed,ref count,info,ref reasons);
   var result=new StringBuilder("RmGetList="+error+" files="+files.Length+"\n");
   for(int i=0;i<count;i++)result.Append(info[i].process.pid).Append(" ").Append(info[i].name).Append(" service=").Append(info[i].service).AppendLine();return result.ToString();
  }finally{RmEndSession(session);}
 }
 [StructLayout(LayoutKind.Sequential)] struct RawStartup {
  public int cb; public IntPtr reserved,desktop,title; public int x,y,xsize,ysize,xchars,ychars,fill,flags;
  public short show,reservedSize; public IntPtr reservedBytes,input,output,error;
 }
 [DllImport("kernel32.dll",CharSet=CharSet.Unicode)] static extern void GetStartupInfo(out RawStartup info);
 static string Quote(string value) {return "\""+System.Text.RegularExpressions.Regex.Replace(System.Text.RegularExpressions.Regex.Replace(value,@"(\\*)""",@"$1$1\"""),@"(\\+)$",@"$1$1")+"\"";}
 public static int Main(string[] args) {
  string diagnosticReceipt=null,diagnosticProfile=null;
  try {
   const string exeKey="--dreadnought-browser-executable=",receiptKey="--dreadnought-browser-receipt=";
   string executable=null,receipt=null;
   foreach(string arg in args){if(arg.StartsWith(exeKey))executable=arg.Substring(exeKey.Length);if(arg.StartsWith(receiptKey))receipt=arg.Substring(receiptKey.Length);}
   if(executable==null||receipt==null)throw new Exception("Owned browser executable and receipt required");
   diagnosticReceipt=receipt;
   string originalProfile=null;foreach(string arg in args)if(arg.StartsWith("--user-data-dir="))originalProfile=System.IO.Path.GetFullPath(arg.Substring(16));
   if(originalProfile==null||!String.Equals(System.IO.Path.GetDirectoryName(originalProfile),System.IO.Path.GetDirectoryName(System.IO.Path.GetFullPath(receipt)),StringComparison.OrdinalIgnoreCase)||!System.IO.Path.GetFileName(originalProfile).StartsWith("playwright_"))throw new Exception("Browser profile ownership not established");
   // Playwright owns its empty placeholder. The job owns the actual profile,
   // whose bounded cleanup is completed by the phase runner after process exit.
   string profile=System.IO.Path.Combine(System.IO.Path.GetDirectoryName(originalProfile),"owned-"+System.IO.Path.GetFileName(originalProfile));
   System.IO.Directory.CreateDirectory(profile);diagnosticProfile=profile;
   var command=new StringBuilder(Quote(executable));
   foreach(string arg in args)if(!arg.StartsWith(exeKey)&&!arg.StartsWith(receiptKey))command.Append(" ").Append(Quote(arg.StartsWith("--user-data-dir=")?"--user-data-dir="+profile:arg));
   var process=new ProcessInfo();IntPtr job=IntPtr.Zero;bool assigned=false;
   try {
    job=CreateJobObject(IntPtr.Zero,null);Check(job!=IntPtr.Zero,"Create browser job");
    var limit=new ExtendedLimit();limit.basic.flags=0x2000;
    Check(SetInformationJobObject(job,9,ref limit,Marshal.SizeOf(typeof(ExtendedLimit))),"Own browser lifetime");
    // Preserve Node's inherited Chromium debugging pipes (CRT fd 3 and 4),
    // including STARTUPINFO's reserved handle table, without a shell hop.
    RawStartup inherited;GetStartupInfo(out inherited);
    var startup=new Startup{cb=Marshal.SizeOf(typeof(Startup)),flags=0x100,input=inherited.input,output=inherited.output,error=inherited.error,reservedSize=inherited.reservedSize,reservedBytes=inherited.reservedBytes};
    Check(CreateProcess(executable,command,IntPtr.Zero,IntPtr.Zero,true,0x08000004,IntPtr.Zero,null,ref startup,out process),"Create owned browser suspended");
    Check(AssignProcessToJobObject(job,process.process),"Assign browser before it creates children");assigned=true;
    Check(ResumeThread(process.thread)!=0xffffffff,"Resume owned browser");
    while(WaitForSingleObject(process.process,20)==258&&!System.IO.File.Exists(receipt+".stop")){}
    Check(TerminateJobObject(job,0),"Stop browser descendants");long deadline=Now()+2000;
    while(Active(job)!=0&&Now()<deadline)Thread.Sleep(10);
    uint active=Active(job);if(active!=0)throw new Exception("Browser descendants remain active");
    uint code;Check(GetExitCodeProcess(process.process,out code),"Read browser exit");
    CloseHandle(process.thread);process.thread=IntPtr.Zero;
    CloseHandle(process.process);process.process=IntPtr.Zero;
    CloseHandle(job);job=IntPtr.Zero;
    long profileStarted=Now();string deferred=null;
    try{System.IO.Directory.Delete(profile,true);}
    catch(System.IO.IOException){deferred=profile;}
    catch(UnauthorizedAccessException){deferred=profile;}
    string deferredJson=deferred==null?"null":"\""+deferred.Replace("\\","\\\\").Replace("\"","\\\"")+"\"";
    System.IO.File.WriteAllText(receipt,"{\"pid\":"+System.Diagnostics.Process.GetCurrentProcess().Id+",\"browserPid\":"+process.pid+",\"activeProcesses\":0,\"profileRemoved\":"+(deferred==null?"true":"false")+",\"profileDeferred\":"+deferredJson+",\"profileCleanupMs\":"+(Now()-profileStarted)+",\"exitCode\":"+code+"}");
    return (int)code;
   } finally {
    if(process.process!=IntPtr.Zero&&!assigned)TerminateProcess(process.process,125);
    if(job!=IntPtr.Zero)CloseHandle(job);
    foreach(var h in new[]{process.thread,process.process})if(h!=IntPtr.Zero)CloseHandle(h);
   }
  } catch(Exception e){if(diagnosticReceipt!=null)try{System.IO.File.WriteAllText(diagnosticReceipt+".error",e.ToString());System.IO.File.WriteAllText(diagnosticReceipt+".owners",LockOwners(diagnosticProfile));}catch{}Console.Error.WriteLine(e);return 1;}
 }
 [StructLayout(LayoutKind.Sequential)] struct Security { public int length; public IntPtr descriptor; public int inherit; }
 [StructLayout(LayoutKind.Sequential, CharSet=CharSet.Unicode)] struct Startup {
  public int cb; public string reserved, desktop, title; public int x,y,xsize,ysize,xchars,ychars,fill,flags;
  public short show,reservedSize; public IntPtr reservedBytes,input,output,error;
 }
 [StructLayout(LayoutKind.Sequential)] struct ProcessInfo { public IntPtr process,thread; public int pid,tid; }
 [StructLayout(LayoutKind.Sequential)] struct BasicLimit {
  public long processTime,jobTime; public uint flags; public UIntPtr minWorking,maxWorking;
  public uint activeLimit; public UIntPtr affinity; public uint priority,scheduling;
 }
 [StructLayout(LayoutKind.Sequential)] struct IO { public ulong readOps,writeOps,otherOps,readBytes,writeBytes,otherBytes; }
 [StructLayout(LayoutKind.Sequential)] struct ExtendedLimit { public BasicLimit basic; public IO io; public UIntPtr processMemory,jobMemory,peakProcessMemory,peakJobMemory; }
 [StructLayout(LayoutKind.Sequential)] struct Accounting { public long user,kernel,periodUser,periodKernel; public uint faults,total,active,terminated; }
 [DllImport("kernel32.dll",SetLastError=true)] static extern IntPtr CreateJobObject(IntPtr security,string name);
 [DllImport("kernel32.dll",SetLastError=true)] static extern bool SetInformationJobObject(IntPtr job,int kind,ref ExtendedLimit info,int length);
 [DllImport("kernel32.dll",SetLastError=true)] static extern bool AssignProcessToJobObject(IntPtr job,IntPtr process);
 [DllImport("kernel32.dll",SetLastError=true)] static extern bool QueryInformationJobObject(IntPtr job,int kind,out Accounting info,int size,IntPtr returned);
 [DllImport("kernel32.dll",SetLastError=true)] static extern bool TerminateJobObject(IntPtr job,uint code);
 [DllImport("kernel32.dll",SetLastError=true)] static extern bool TerminateProcess(IntPtr process,uint code);
 [DllImport("kernel32.dll",SetLastError=true)] static extern uint ResumeThread(IntPtr thread);
 [DllImport("kernel32.dll",SetLastError=true)] static extern uint WaitForSingleObject(IntPtr handle,uint milliseconds);
 [DllImport("kernel32.dll",SetLastError=true)] static extern bool GetExitCodeProcess(IntPtr process,out uint code);
 [DllImport("kernel32.dll",SetLastError=true)] static extern bool CloseHandle(IntPtr handle);
 [DllImport("kernel32.dll",CharSet=CharSet.Unicode,SetLastError=true)] static extern IntPtr CreateFile(string name,uint access,uint share,ref Security security,uint creation,uint flags,IntPtr template);
 [DllImport("kernel32.dll",CharSet=CharSet.Unicode,SetLastError=true)] static extern bool CreateProcess(string app,StringBuilder command,IntPtr processSecurity,IntPtr threadSecurity,bool inherit,uint flags,IntPtr environment,string cwd,ref Startup startup,out ProcessInfo info);
 static long Now() { return DateTimeOffset.UtcNow.ToUnixTimeMilliseconds(); }
 static void Check(bool ok,string operation) { if(!ok)throw new Win32Exception(Marshal.GetLastWin32Error(),operation); }
 static IntPtr File(string file,bool write) {
  var security=new Security{length=Marshal.SizeOf(typeof(Security)),inherit=1};
  IntPtr handle=CreateFile(file,write?0x40000000u:0x80000000u,3,ref security,write?2u:3u,128,IntPtr.Zero);
  if(handle==new IntPtr(-1)){int code=Marshal.GetLastWin32Error();throw new Win32Exception(code,"Open actor stream "+file+" ("+code+")");}return handle;
 }
 static uint Active(IntPtr job) { Accounting info;Check(QueryInformationJobObject(job,1,out info,Marshal.SizeOf(typeof(Accounting)),IntPtr.Zero),"Query owned job");return info.active; }
 public sealed class Result { public string status; public int pid; public uint exitCode,activeProcesses; public long startedAtMs,finishedAtMs,workDeadlineMs,deadlineMs; }
 public static Result Run(string exe,string command,string cwd,string input,string output,string error,long deadline,int cleanupReserve) {
  IntPtr job=IntPtr.Zero,stdin=IntPtr.Zero,stdout=IntPtr.Zero,stderr=IntPtr.Zero;
  var process=new ProcessInfo();bool assigned=false;
  try {
   long workDeadline=deadline-cleanupReserve;
   if(Now()>=workDeadline)throw new Exception("Actor deadline reached before launch");
   job=CreateJobObject(IntPtr.Zero,null);Check(job!=IntPtr.Zero,"Create private job");
   var limit=new ExtendedLimit();limit.basic.flags=0x2000;
   Check(SetInformationJobObject(job,9,ref limit,Marshal.SizeOf(typeof(ExtendedLimit))),"Set owned job limits");
   stdin=File(String.IsNullOrEmpty(input)?"NUL":input,false);stdout=File(output,true);stderr=File(error,true);
   var startup=new Startup{cb=Marshal.SizeOf(typeof(Startup)),flags=0x100,input=stdin,output=stdout,error=stderr};
   Check(CreateProcess(exe,new StringBuilder(command),IntPtr.Zero,IntPtr.Zero,true,0x08000004,IntPtr.Zero,cwd,ref startup,out process),"Create suspended actor");
   Check(AssignProcessToJobObject(job,process.process),"Assign suspended actor to job");assigned=true;
   long started=Now();if(started>=workDeadline)throw new Exception("Actor deadline reached before resume");
   Check(ResumeThread(process.thread)!=0xffffffff,"Resume actor");
   uint wait=WaitForSingleObject(process.process,(uint)Math.Max(0,workDeadline-Now()));
   if(wait!=0&&wait!=258)throw new Win32Exception(Marshal.GetLastWin32Error(),"Wait actor");
   bool timedOut=wait==258||Now()>workDeadline;
   uint code=0;if(!timedOut)Check(GetExitCodeProcess(process.process,out code),"Read actor exit");
   Check(TerminateJobObject(job,timedOut?124u:0u),"Stop owned actor job");
   while(Active(job)!=0&&Now()<deadline)Thread.Sleep(10);
   uint active=Active(job);
   if(active!=0)throw new Exception("Owned descendants not confirmed stopped before deadline");
   return new Result{status=timedOut?"timed-out":(code==0?"completed":"failed"),pid=process.pid,exitCode=timedOut?124u:code,activeProcesses=active,startedAtMs=started,finishedAtMs=Now(),workDeadlineMs=workDeadline,deadlineMs=deadline};
  } finally {
   if(process.process!=IntPtr.Zero&&!assigned)TerminateProcess(process.process,125);
   if(job!=IntPtr.Zero)CloseHandle(job);
   foreach(IntPtr handle in new[]{process.thread,process.process,stdin,stdout,stderr})if(handle!=IntPtr.Zero)CloseHandle(handle);
  }
 }
}
'@
$sourceHash = [BitConverter]::ToString([Security.Cryptography.SHA256]::Create().ComputeHash([Text.Encoding]::UTF8.GetBytes($nativeSource))).Replace('-','').ToLowerInvariant()
$cacheDirectory = Join-Path ([IO.Path]::GetTempPath()) 'dreadnought-native-supervisor-cache'
[IO.Directory]::CreateDirectory($cacheDirectory) | Out-Null
$assembly = Join-Path $cacheDirectory ($sourceHash + '.exe')
$cacheHit = [IO.File]::Exists($assembly)
if (!$cacheHit) {
 $temporaryAssembly = Join-Path $cacheDirectory ($sourceHash + '.' + [Guid]::NewGuid().ToString('N') + '.exe')
 try {
  Add-Type -TypeDefinition $nativeSource -OutputAssembly $temporaryAssembly -OutputType ConsoleApplication
  try { [IO.File]::Move($temporaryAssembly, $assembly) }
  catch { if (![IO.File]::Exists($assembly)) { throw } }
 } finally { if ([IO.File]::Exists($temporaryAssembly)) { [IO.File]::Delete($temporaryAssembly) } }
}
[Reflection.Assembly]::LoadFrom($assembly) | Out-Null
$env:DREADNOUGHT_NATIVE_ASSEMBLY = $assembly
@{helperStartedAtMs=$helperStarted;nativeReadyAtMs=[DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds();assemblyCacheHit=$cacheHit;sourceHash=$sourceHash} |
 ConvertTo-Json | Set-Content -LiteralPath (Join-Path (Split-Path $Config) 'native-startup.json') -Encoding UTF8
try {
 $result = [ActorJob]::Run($settings.executable,$settings.commandLine,$settings.cwd,$settings.stdinFile,$settings.stdoutFile,$settings.stderrFile,[long]$settings.deadlineMs,[int]$settings.cleanupReserveMs)
 $result | ConvertTo-Json -Depth 4 | Set-Content -LiteralPath $settings.resultFile -Encoding UTF8
} catch {
 @{status='supervisor-failed';error=$_.Exception.Message} | ConvertTo-Json | Set-Content -LiteralPath $settings.resultFile -Encoding UTF8
 exit 1
}
