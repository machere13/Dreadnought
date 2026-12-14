// @vitest-environment node
import {describe, expect, it} from 'vitest';
import {getContext, getEntry} from '../src/query/index.mjs';
import {makeCatalog} from './queryFixtures';

function fixture() {
  const catalog = makeCatalog();
  const binding = catalog.entries[0].bindings[0];
  binding.examples = [{id:'basic', code:'<Button />'}, {id:'usage', code:'<Button type="submit">Save</Button>'}];
  binding.contracts[0].variants = [
    {properties:[
      {name:'href',type:'undefined',optional:true,origin:'library'},
      {name:'type',type:'"button" | "submit"',optional:true,origin:'dependency'},
      {name:'variant',type:'"primary" | "secondary" | undefined',optional:true,origin:'library'},
      {name:'ref',type:'Ref<HTMLButtonElement>',optional:true,origin:'library'},
      {name:'value',type:'string',optional:true,origin:'library'},
    ]},
    {properties:[
      {name:'href',type:'string',optional:false,origin:'library'},
      {name:'type',type:'undefined',optional:true,origin:'library'},
      {name:'ref',type:'Ref<HTMLAnchorElement>',optional:true,origin:'library'},
      {name:'value',type:'() => string',optional:true,origin:'library'},
    ]},
  ] as any;
  return catalog;
}

describe('usage context', () => {
  it('rejects unknown parts instead of silently returning the parent', () => {
    expect(() => getContext(fixture(), {components: ['Button.Missing']}))
      .toThrow(expect.objectContaining({code: 'UNKNOWN_COMPONENT'}));
  });

  it('keeps composition links on large single contracts within the full response limit', () => {
    const catalog = fixture();
    const entry = catalog.entries[0];
    Object.assign(entry, {constraints: ['x'.repeat(17000)], composesWith: ['action:copy']});
    const options = {components: ['Button']};
    const result = getContext(catalog, options, 300);
    expect(result.items[0].constraints).toEqual(entry.constraints);
    expect(result.items[0].composesWith).toEqual(['action:copy']);
    Object.assign(entry, {composesWith: ['x'.repeat(17000)]});
    const limited = getContext(catalog, options, 300);
    expect(limited.items[0]).not.toHaveProperty('composesWith');
    expect(limited.truncated).toBe(true);
    expect(result.truncated).toBe(true);
    expect(() => getContext(catalog, {...options, maxBytes: 16384}, 300))
      .toThrow(expect.objectContaining({code: 'BUDGET_TOO_SMALL'}));
    Object.assign(entry, {constraints: ['x'.repeat(32500)]});
    expect(() => getContext(catalog, options, 300))
      .toThrow(expect.objectContaining({code: 'BUDGET_TOO_SMALL'}));
  });

  it('projects named inherited and library props while preserving union branches', () => {
    const catalog=fixture();
    const result=getContext(catalog,{components:['Button'],properties:{Button:['href','type']}});
    expect(result.apiCoverage).toBe('requested');
    expect(result.items[0].api.overloads[0].variants).toEqual([
      {'href?':'undefined','type?':'"button" | "submit"'},
      {href:'string','type?':'undefined'},
    ]);
    expect(result.items[0]).not.toHaveProperty('example');
    expect(result.items[0].api.overloads[0].common).toEqual({});
    expect(()=>getContext(catalog,{components:['Button'],properties:{Button:['typo']}}))
      .toThrow(expect.objectContaining({code:'UNKNOWN_PROPERTY'}));
  });
  it('keeps only transitive types and defaults used by the projection', () => {
    const catalog=fixture();
    const binding=catalog.entries[0].bindings[0];
    binding.defaults={value:'initial',variant:'primary'};
    Object.assign(binding.contracts[0],{types:{Choice:'Entry | null',Entry:'{ id: number }',Unused:'boolean'}});
    binding.contracts[0].variants[0].properties.push({name:'choice',type:'Choice',optional:true,origin:'library'} as any);
    const result=getContext(catalog,{components:['Button'],properties:{Button:['choice','value']}});
    expect(result.items[0].api.types).toEqual({Choice:'Entry | null',Entry:'{ id: number }'});
    expect(result.items[0].api.defaults).toEqual({value:'initial'});
    for (const properties of [{}, {Button:[]}, {Button:['value'],Other:['value']}]) {
      expect(()=>getContext(catalog,{components:['Button'],properties})).toThrow(expect.objectContaining({code:'INVALID_ARGUMENTS'}));
    }
  });
  it('returns a requested composition recipe with its guarantees without a second API request', () => {
    const catalog=fixture();
    const recipe={id:'controlled-select',code:'<Button />',summary:'Controlled ownership',guarantees:['Change is a request'],responsibilities:['Parent updates value']};
    catalog.entries[0].bindings[0].examples.push(recipe as any);
    const result=getContext(catalog,{components:['Button'],recipe:'controlled-select'});
    expect(result.items[0].example).toEqual(recipe);
    expect(result.items[0].api.overloads[0].variants).toHaveLength(2);
    expect(result.items[0].recipes).toEqual([{id:recipe.id,summary:recipe.summary}]);
    expect(()=>getContext(catalog,{components:['Button'],recipe:'missing'}))
      .toThrow(expect.objectContaining({code:'UNKNOWN_EXAMPLE'}));
  });
  it('never silently replaces an explicitly requested recipe with a smaller unrelated example', () => {
    const catalog=fixture();
    catalog.entries[0].bindings[0].examples.push({id:'large-recipe',summary:'Recipe',code:'x'.repeat(2000)} as any);
    expect(()=>getContext(catalog,{components:['Button'],recipe:'large-recipe',maxBytes:1000}))
      .toThrow(expect.objectContaining({code:'BUDGET_TOO_SMALL'}));
  });
  it('identifies the exact catalog snapshot even when package versions stay the same', () => {
    const catalog = fixture();
    const first = getContext(catalog,{components:['Button']});
    expect(first.catalogRevision).toMatch(/^[a-f0-9]{64}$/);
    expect(getContext(catalog,{components:['Button']}).catalogRevision).toBe(first.catalogRevision);
    catalog.entries[0].constraints.push('New composition constraint');
    expect(getContext(catalog,{components:['Button']}).catalogRevision).not.toBe(first.catalogRevision);
  });
  it('supplies callbacks, required fields and distinct ref branches without a second API query', () => {
    const catalog = fixture();
    for (const variant of catalog.entries[0].bindings[0].contracts[0].variants) {
      variant.properties.push({name:'onValueChange',type:'(value: string | null) => void',optional:true,origin:'library'} as any);
    }
    const result = getContext(catalog,{components:['Button']});
    expect(result.apiCoverage).toBe('library');
    expect(result.items[0].api.overloads[0]).toMatchObject({
      common:{'onValueChange?':'(value: string | null) => void'},
      variants:[{'ref?':'Ref<HTMLButtonElement>','href?':'undefined'}, {href:'string','ref?':'Ref<HTMLAnchorElement>'}],
    });
    expect(result.items[0].api.inherited).toBe('get --section api --include-inherited');
  });

  it('keeps composition constraints and compound contracts in the initial answer', () => {
    const catalog = fixture();
    catalog.entries[0].constraints = ['Do not nest this control in a label.'];
    const binding = structuredClone(catalog.entries[0].bindings[0]);
    binding.id = 'react-ui-part';
    (binding as any).propertyPath = ['Part'];
    catalog.entries[0].bindings.push(binding);
    const result = getContext(catalog,{components:['Button']});
    expect(result.items[0].constraints).toEqual(catalog.entries[0].constraints);
    expect(result.items[0].parts[0].api.overloads).toHaveLength(1);
    expect(() => getContext(catalog,{components:['Button'],maxBytes:500}))
      .toThrow(expect.objectContaining({code:'BUDGET_TOO_SMALL'}));
  });

  it('defaults to a library contract and keeps the existing primitive hints', () => {
    const catalog = fixture();
    const result = getContext(catalog,{components:['Button']});
    expect(result).toMatchObject({format:'usage',apiCoverage:'library',truncated:false});
    expect(result.items[0]).toMatchObject({binding:{importPath:'@dreadnought/ui/react'},
      props:{href:'undefined | string',variant:'"primary" | "secondary" | undefined'},
      example:{id:'usage',code:'<Button type="submit">Save</Button>'}});
    expect(result.items[0].variants).toBeUndefined();
    expect(result.items[0].description).toBeUndefined();
    expect(getEntry(catalog,'Button',{binding:'react-ui',section:'api',property:'ref'}).contracts[0].variants)
      .toHaveLength(2);
  });

  it('does not turn an absent branch or a partly complex property into a complete simple type', () => {
    const result = getContext(fixture(),{components:['Button']});
    expect(result.items[0].props).not.toHaveProperty('type');
    expect(result.items[0].props).not.toHaveProperty('value');
    expect(result.items[0].props).not.toHaveProperty('ref');
  });

  it('keeps overload branches available in contract format', () => {
    const result = getContext(fixture(),{components:['Button'],format:'contract'});
    expect(result.format).toBe('contract');
    expect(result.items[0].variants[0]).toHaveLength(2);
    expect(result.items[0].variants[0][1]).toContainEqual({name:'href',type:'string',required:true});
  });

  it('does not repeat unrelated payload definitions in a targeted property answer', () => {
    const catalog = fixture();
    (catalog.entries[0].bindings[0].contracts[0] as any).types = {
      UnrelatedOptions:'{ label: string; value: string }',
    };
    const result = getEntry(catalog,'Button',{binding:'react-ui',section:'api',property:'ref'});
    expect(result.contracts[0].types).toEqual({});
  });

  it('omits whole examples at a small byte limit and marks truncation', () => {
    const catalog = fixture();
    for (const example of catalog.entries[0].bindings[0].examples) example.code = 'я'.repeat(1000);
    const result = getContext(catalog,{components:['Button'],maxBytes:1000});
    expect(Buffer.byteLength(JSON.stringify(result),'utf8')).toBeLessThanOrEqual(1000);
    expect(result.truncated).toBe(true);
    expect(result.items[0].example).toBeUndefined();
  });

  it('uses a shorter checked example instead of dropping all usage help', () => {
    const catalog = fixture();
    catalog.entries[0].bindings[0].examples[1].code = 'я'.repeat(1000);
    const result = getContext(catalog,{components:['Button'],maxBytes:1000});
    expect(result.items[0].example).toEqual({id:'basic',code:'<Button />'});
    expect(result.truncated).toBe(true);
    expect(result.items[0].api.overloads[0].variants).toHaveLength(2);
    expect(Buffer.byteLength(JSON.stringify(result),'utf8')).toBeLessThanOrEqual(1000);
  });

  it('reserves examples for later components before expanding an earlier example', () => {
    const catalog = fixture();
    const second = structuredClone(catalog.entries[0]);
    second.id = 'component:second';
    second.name = 'Second';
    second.bindings[0].examples = [{id:'usage',code:'x'.repeat(100)}];
    catalog.entries.push(second);
    catalog.entries[0].bindings[0].examples[1].code = 'x'.repeat(600);
    const baseline = getContext(catalog,{components:['Button','Second'],maxBytes:32768});
    for (const item of baseline.items) for (const key of ['example','props','composesWith']) delete item[key];
    const budget = Buffer.byteLength(JSON.stringify(baseline),'utf8') + 650;
    const result = getContext(catalog,{components:['Button','Second'],maxBytes:budget});
    expect(result.items.map(item => item.example?.id)).toEqual(['basic','usage']);
    expect(result.truncated).toBe(true);
    expect(Buffer.byteLength(JSON.stringify(result),'utf8')).toBeLessThanOrEqual(budget);
  });

  it('rejects unknown formats instead of silently providing a different contract', () => {
    expect(() => getContext(fixture(),{components:['Button'],format:'typo'}))
      .toThrow(expect.objectContaining({code:'INVALID_ARGUMENTS'}));
  });
});

describe('brief context', () => {
  it('rejects unknown props and incomplete branches in the catalog', async () => {
    const {validateCatalog}=await import('../src/query/loadCatalog.mjs');
    const catalog=makeCatalog();
    const binding=catalog.entries[0].bindings[0];
    Object.assign(binding.contracts[0].variants[0],{properties:[
      {name:'title',type:'string',origin:'library',optional:false},
      {name:'value',type:'string',origin:'library',optional:true},
    ]});
    for(const props of [['value'],['title','unknown'],['title','title']]){
      Object.assign(binding,{brief:{props,note:'Example'}});
      expect(()=>validateCatalog(catalog)).toThrow(expect.objectContaining({code:'INVALID_CATALOG'}));
    }
    Object.assign(binding,{brief:{props:['title'],note:'Example'}});
    expect(validateCatalog(catalog)).toBe(catalog);
  });
  const request = {components:['Button'], format:'brief'};
  it('keeps variant and budget boundaries explicit', () => {
    const catalog=fixture();
    const binding=catalog.entries[0].bindings[0];
    expect(()=>getContext(catalog,request)).toThrow(expect.objectContaining({code:'BRIEF_UNAVAILABLE'}));
    Object.assign(binding,{brief:{props:['type'],note:'Button mode'}});
    const result=getContext(catalog,request);
    expect(result.items[0].api).toEqual({'type?':'"button" | "submit"'});
    const bytes=Buffer.byteLength(JSON.stringify(result));
    expect(()=>getContext(catalog,{...request,maxBytes:bytes-1})).toThrow(expect.objectContaining({code:'BUDGET_TOO_SMALL'}));
    for(const option of [{properties:{Button:['type']}},{recipe:'basic'},{includeTokens:true}]){
      expect(()=>getContext(catalog,{...request,...option})).toThrow(expect.objectContaining({code:'INVALID_ARGUMENTS'}));
    }
  });
});
