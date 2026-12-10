// 260812_code
// 260812_documentation
using System;

namespace TingenWebService.Core.Trove
{
    /// <summary>Builds the running log entries written to the session logs.</summary>
    public class RunningLog
    {
        /// <summary>Builds the running log entry for a parsed request.</summary>
        /// <param name="request">The request sent from Avatar.</param>
        /// <returns>The formatted running log entry.</returns>
        internal static string ParseRequest(string request) =>
            $"**PARSE REQUEST**  {Environment.NewLine}" +
            $"Request: {request}  {Environment.NewLine}" +
            $"{Environment.NewLine}";

        /// <summary>Builds the running log entry for a form ID translation.</summary>
        /// <param name="formId">The original form ID sent from Avatar.</param>
        /// <param name="formName">The translated form name.</param>
        /// <returns>The formatted running log entry.</returns>
        internal static string TranslateFormId(string formId, string formName) =>
            $"**TRANSLATE FORM**  {Environment.NewLine}" +
            $"Form ID: `{formId}` => Form Name: `{formName}`  {Environment.NewLine}" +
            $"{Environment.NewLine}";
    }
}