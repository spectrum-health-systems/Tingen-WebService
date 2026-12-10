// 260812_code
// 260812_documentation

using System.Collections.Generic;
using System.IO;
using TingenWebService.Core.Logger;
using TingenWebService.Core.Session;

namespace TingenWebService.Module.OpenIncident
{
    /// <summary>Handles the OpenIncident module requests.</summary>
    internal class OpenIncidentRequest
    {
        /// <summary>Parses the OpenIncident request, skipping processing for users on the bypass list.</summary>
        /// <remarks>
        /// This method:
        /// <list type="number">
        /// <item>Loads the OpenIncident module configuration.</item>
        /// <item>Checks whether the module is enabled.</item>
        /// <item>Skips processing when the user is on the bypass list.</item>
        /// </list>
        /// </remarks>
        /// <param name="sess">The current Tingen Web Service session being processed.</param>
        /// <example>
        /// <code>
        /// OpenIncidentRequest.Parse(sess);
        /// </code>
        /// </example>
        internal static void Parse(Sess sess)
        {
            LogEvent.Trace(1, sess.Trc.Lmt, sess.Trc.Fld);

            var configPath = Path.Combine(sess.FrameworkSetting.ConfigRoot, "OpenIncident.config");

            var openIncidentConfig = OpenIncidentSetting.Load(configPath, sess.Trc);

            if (ModuleEnabled(openIncidentConfig.Mode, sess.Trc))
            {
                LogEvent.Trace(4, sess.Trc.Lmt, sess.Trc.Fld);
            }

            if (BypassUser(sess.OptionObject.SentOptionObject.OptionUserId, openIncidentConfig.BypassList, sess.Trc))
            {
                LogEvent.Trace(4, sess.Trc.Lmt, sess.Trc.Fld);

                sess.RunningLog += $"Bypass user {sess.OptionObject.SentOptionObject.OptionUserId} detected. OpenIncident module will not be processed.\n";

                return;
            }

            LogEvent.Trace(1, sess.Trc.Lmt, sess.Trc.Fld);
        }

        /// <summary>Determines whether the OpenIncident module is enabled.</summary>
        /// <param name="mode">The configured module mode.</param>
        /// <param name="trc">The tracer object for logging.</param>
        /// <returns><c>true</c> if the mode is <c>enabled</c>; otherwise, <c>false</c>.</returns>
        private static bool ModuleEnabled(string mode, Tracer trc)
        {
            LogEvent.Trace(1, trc.Lmt, trc.Fld);

            return !string.IsNullOrEmpty(mode) && mode.Equals("enabled", System.StringComparison.OrdinalIgnoreCase);
        }

        /// <summary>Determines whether the user is on the OpenIncident bypass list.</summary>
        /// <param name="userId">The Avatar username of the user.</param>
        /// <param name="bypassList">The list of Avatar usernames that bypass the module.</param>
        /// <param name="trc">The tracer object for logging.</param>
        /// <returns><c>true</c> if the user is on the bypass list; otherwise, <c>false</c>.</returns>
        private static bool BypassUser(string userId, List<string> bypassList, Tracer trc)
        {
            LogEvent.Trace(1, trc.Lmt, trc.Fld);

            if (string.IsNullOrEmpty(userId))
            {
                return false;
            }

            var bypassListNormalized = GetBypassList(bypassList, trc);

            foreach (var bypassUser in bypassListNormalized)
            {
                if (userId.Equals(bypassUser, System.StringComparison.OrdinalIgnoreCase))
                {
                    return true;
                }
            }

            return false;
        }
        /// <summary>Gets the bypass list, returning an empty list when none is configured.</summary>
        /// <param name="bypassList">The list of Avatar usernames that bypass the module.</param>
        /// <param name="trc">The tracer object for logging.</param>
        /// <returns>The bypass list, or an empty list if none is configured.</returns>
        private static List<string> GetBypassList(List<string> bypassList, Tracer trc)
        {
            LogEvent.Trace(1, trc.Lmt, trc.Fld);

            if (bypassList == null)
            {
                return new List<string>();
            }

            return bypassList;
        }
    }
}