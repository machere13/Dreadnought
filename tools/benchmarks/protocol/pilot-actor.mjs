import fs from 'node:fs/promises';
import {runAppServerActor} from '../app-server-actor.mjs';

const config=JSON.parse(await fs.readFile(process.argv[2],'utf8'));
if(!config.codexHome) throw Error('An isolated Codex home is required');
process.env.CODEX_HOME=config.codexHome;
config.prompt=await fs.readFile(config.promptFile,'utf8');
const result=await runAppServerActor({...config,requiredSandboxType:'workspaceWrite'});
process.exitCode=result.errors.length?1:0;
