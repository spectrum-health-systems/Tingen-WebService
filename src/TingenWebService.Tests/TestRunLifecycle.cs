using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace TingenWebService.Tests
{
    /// <summary>Starts and finishes the <see cref="TestRunLog"/> once per test run.</summary>
    [TestClass]
    public sealed class TestRunLifecycle
    {
        [AssemblyInitialize]
        public static void StartRun(TestContext context) => TestRunLog.Start();

        [AssemblyCleanup]
        public static void FinishRun() => TestRunLog.Finish();
    }
}
