// 260812_code
// 260812_documentation

using System.IO;
using ScriptLinkStandard.Objects;
using TingenWebService.Core.Avatar;
using TingenWebService.Module.OpenIncident;

namespace TingenWebService.Core.Session
{
    /// <summary>The Tingen Web Service session object.</summary>
    /// <remarks>
    /// <note type="note" title="About the Tingen Web Service Session">
    /// This class contains everything needed for the Tingen Web Service to process
    /// a request, including:
    /// <list type="bullet">
    /// <item>The request (sentScriptParam)</item>
    /// <item>The <i>original</i> data from Avatar (<see cref="Avatar.AvatarOptionObject"/>)</item>
    /// <item>The <i>working</i> (<see cref="AvatarOptionObject.WorkerOptionObject"/>) and <i>completed</i> data (<see cref="AvatarOptionObject.CompleteOptionObject"/>) from Avatar</item>
    /// <item>Various settings, configurations, and framework information</item>
    /// <item>Details about the session</item>
    /// </list>
    /// </note>
    /// </remarks>
    internal class Sess
    {
        /// <summary>The <see cref="Core.RuntimeSetting"> runtime settings</see>.</summary>
        public RuntimeSetting RuntimeSetting { get; set; }

        /// <summary>The <see cref="Framework"> framework components</see>.</summary>
        public Framework.FrameworkSetting FrameworkSetting { get; set; }

        /// <summary>The Tingen Web Service <see cref="Core.AppSetting"> configuration settings</see>.</summary>
        public AppSetting AppSetting { get; set; }

        /// <summary>The module settings for the session.</summary>
        public ModuleSetting ModuleSetting { get; set; }

        /// <summary>The script parameter sent from Avatar.</summary>
        /// <remarks>Written to the session log.</remarks>
        public string SentScriptParameter { get; set; }

        /// <summary>The Avatar OptionObjects associated with the session.</summary>
        public AvatarOptionObject OptionObject { get; set; }

        /// <summary>The tracer information for the session.</summary>
        public Tracer Trc { get; set; }

        /// <summary>The folder path that will store session data.</summary>
        public string SessionFolder { get; set; }

        /// <summary>The running log for the session.</summary>
        /// <remarks>The running log.</remarks>
        public string RunningLog { get; set; }

        /// <summary>The running details for the session.</summary>
        /// <remarks>The running detail.</remarks>
        public string RunningDetail { get; set; }

        /// <summary>Start a new Tingen Web Service session.</summary>
        /// <param name="sentOptionObject">The <see cref="OptionObject2015"/> sent from Avatar.</param>
        /// <param name="sentScriptParameter">The script parameter sent from Avatar.</param>
        /// <param name="runtimeSetting">The <see cref="Core.RuntimeSetting"> runtime configuration settings</see>.</param>
        /// <param name="frameworkSetting">The <see cref="FrameworkSetting"> framework components</see>.</param>
        /// <returns>A new Tingen Web Service session object.</returns>
        internal static Sess StartSession(OptionObject2015 sentOptionObject, string sentScriptParameter, RuntimeSetting runtimeSetting, Framework.FrameworkSetting frameworkSetting)
        {
            //LogEvent.Primeval("PRELOG-TRACE-Sess-StartSession");

            AppSetting appSetting = AppSetting.Load(Path.Combine(frameworkSetting.ConfigRoot, "TingenWebService.config"));
            string sessionFolder  = Path.Combine(frameworkSetting.SessionRoot, sentOptionObject.OptionUserId, runtimeSetting.CurrentDate, runtimeSetting.CurrentTime);

            return new Sess
            {
                RuntimeSetting      = runtimeSetting,
                FrameworkSetting    = frameworkSetting,
                AppSetting          = appSetting,
                OptionObject        = AvatarOptionObject.Build(sentOptionObject),
                SentScriptParameter = sentScriptParameter,
                Trc                 = Tracer.Build(appSetting.TraceLimit, sessionFolder),
                SessionFolder       = sessionFolder,
                RunningLog          = string.Empty,
                RunningDetail       = string.Empty,
            };
        }
    }

    /// <summary>Provides trace logging settings for a session.</summary>
    internal class Tracer
    {
        //LogEvent.Primeval("PRELOG-TRACE-Sess-StartSession");

        /// <summary>The trace level limit. Trace logs above this level are not written.</summary>
        public int Lmt { get; set; }

        /// <summary>The folder where trace logs are written.</summary>
        public string Fld { get; set; }

        /// <summary>Builds a new tracer.</summary>
        /// <param name="traceLimit">The trace level limit.</param>
        /// <param name="sessionFolder">The folder where trace logs are written.</param>
        /// <returns>A new tracer object.</returns>
        public static Tracer Build(int traceLimit, string sessionFolder)
        {
            return new Tracer()
            {
                Lmt = traceLimit,
                Fld = sessionFolder
            };
        }
    }

    /// <summary>Contains the module-specific settings for a session.</summary>
    public class ModuleSetting
    {
        /// <summary>The OpenIncident module configuration.</summary>
        public OpenIncidentSetting OpenIncidentConfig { get; set; }
    }

}