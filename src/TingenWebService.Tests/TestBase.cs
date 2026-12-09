using System.Diagnostics;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace TingenWebService.Tests
{
    /// <summary>Base class for test classes. Records each test's outcome in the <see cref="TestRunLog"/>.</summary>
    public abstract class TestBase
    {
        private Stopwatch _stopwatch;

        /// <summary>Set by MSTest.</summary>
        public TestContext TestContext { get; set; }

        [TestInitialize]
        public void StartTestTimer() => _stopwatch = Stopwatch.StartNew();

        [TestCleanup]
        public void LogTestResult()
        {
            _stopwatch.Stop();

            TestRunLog.Record(GetType().Name, TestContext.TestDisplayName, TestContext.CurrentTestOutcome, _stopwatch.Elapsed);
        }
    }
}
