export interface TestScenario{name:string;input:Record<string,unknown>;expectedTools:string[];forbiddenTools?:string[];timeoutMs?:number;}
export interface AgentFn{(input:Record<string,unknown>):Promise<{tools:string[];output:unknown;durationMs:number}>;}
export interface TestResult{name:string;passed:boolean;toolsCalled:string[];expectedToolsMatched:boolean;forbiddenToolsAvoided:boolean;withinTimeout:boolean;errors:string[];}
export interface HarnessReport{passed:boolean;total:number;passedCount:number;failedCount:number;results:TestResult[];}