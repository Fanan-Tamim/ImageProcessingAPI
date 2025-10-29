import { DisplayProcessor, SpecReporter, StacktraceOption } from 'jasmine-spec-reporter';

class CustomProcessor extends DisplayProcessor {
  public displayJasmineStarted(info: jasmine.JasmineStartedInfo, log: string): string {
    return `${log}`;
  }
}

const reporter = new SpecReporter({
  spec: {
    displayStacktrace: StacktraceOption.NONE,
  },
  customProcessors: [CustomProcessor],
});

// Force TypeScript to accept it as a valid reporter
jasmine.getEnv().clearReporters();
jasmine.getEnv().addReporter(reporter as unknown as jasmine.CustomReporter);
