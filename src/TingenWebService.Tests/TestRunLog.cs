using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Text;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace TingenWebService.Tests
{
    /// <summary>Writes the results of each test run to <c>AppData\TestLogs\YYMMDD-HHMMSS\results.log</c>.</summary>
    /// <remarks>
    /// The root folder comes from the <c>TestLogsRoot</c> assembly metadata set in the test project file, so the location doesn't
    /// depend on where the tests are run from. Logging never fails a test run: any I/O problem is swallowed.
    /// </remarks>
    internal static class TestRunLog
    {
        private static readonly object Gate = new object();
        private static readonly List<UnitTestOutcome> Outcomes = new List<UnitTestOutcome>();

        private static string _logFile;
        private static DateTime _started;

        internal static string RunFolder { get; private set; }

        internal static void Start()
        {
            lock (Gate)
            {
                _started = DateTime.Now;
                Outcomes.Clear();

                try
                {
                    RunFolder = Path.Combine(GetRoot(), _started.ToString("yyMMdd-HHmmss"));
                    Directory.CreateDirectory(RunFolder);

                    _logFile = Path.Combine(RunFolder, "results.log");

                    File.WriteAllText(_logFile, $"Test run started: {_started:yyyy-MM-dd HH:mm:ss}{Environment.NewLine}{Environment.NewLine}");
                }
                catch (Exception)
                {
                    _logFile = null;
                }
            }
        }

        internal static void Record(string testClass, string testName, UnitTestOutcome outcome, TimeSpan duration)
        {
            lock (Gate)
            {
                Outcomes.Add(outcome);

                Append($"{outcome,-12} {testClass}.{testName} ({duration.TotalMilliseconds:0} ms){Environment.NewLine}");
            }
        }

        internal static void Finish()
        {
            lock (Gate)
            {
                var summary = new StringBuilder();

                summary.AppendLine();
                summary.AppendLine($"Total: {Outcomes.Count}");
                summary.AppendLine($"Passed: {Outcomes.Count(o => o == UnitTestOutcome.Passed)}");
                summary.AppendLine($"Failed: {Outcomes.Count(o => o == UnitTestOutcome.Failed)}");
                summary.AppendLine($"Other: {Outcomes.Count(o => o != UnitTestOutcome.Passed && o != UnitTestOutcome.Failed)}");
                summary.AppendLine($"Duration: {(DateTime.Now - _started).TotalSeconds:0.0} s");

                Append(summary.ToString());
            }
        }

        private static void Append(string text)
        {
            if (_logFile == null)
            {
                return;
            }

            try
            {
                File.AppendAllText(_logFile, text);
            }
            catch (Exception)
            {
                // Logging must never fail a test run.
            }
        }

        private static string GetRoot()
        {
            var root = typeof(TestRunLog).Assembly
                .GetCustomAttributes<AssemblyMetadataAttribute>()
                .FirstOrDefault(a => a.Key == "TestLogsRoot")?.Value;

            return string.IsNullOrWhiteSpace(root)
                ? Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "AppData", "TestLogs")
                : root;
        }
    }
}
