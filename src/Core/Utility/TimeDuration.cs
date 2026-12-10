// 260812_code
// 260812_documentation
using System;

namespace TingenWebService.Core.Utility
{
    /// <summary>Provides time duration calculations for session and trace logs.</summary>
    internal class TimeDuration
    {
        /// <summary>Calculates the duration between two times.</summary>
        /// <param name="start">The start time, in the <c>HHmmss</c> format.</param>
        /// <param name="startMs">The start milliseconds, in the <c>fffffff</c> format.</param>
        /// <param name="end">The end time, in the <c>HHmmss</c> format.</param>
        /// <param name="endMs">The end milliseconds, in the <c>fffffff</c> format.</param>
        /// <returns>The duration, in the <c>hh:mm:ss.fffffff</c> format.</returns>
        internal static string GetDuration(string start, string startMs, string end, string endMs)
        {
            //LogEvent.Primeval("PRELOG-TRACE-TimeDuration-GetDuration");

            string durationTime = (DateTime.ParseExact(end, "HHmmss", null) - DateTime.ParseExact(start, "HHmmss", null)).ToString(@"hh\:mm\:ss");
            string durationMs   = (DateTime.ParseExact(endMs, "fffffff", null) - DateTime.ParseExact(startMs, "fffffff", null)).ToString("fffffff");

            return $"{durationTime}.{durationMs}";
        }
    }
}