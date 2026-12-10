// 260812_code
// 260812_documentation

namespace TingenWebService.Core.Trove
{
    /// <summary>Builds the error messages written to the logs.</summary>
    internal class ErrorMessage
    {
        /// <summary>Generic error with message.</summary>
        /// <param name="errorMessage">The error message.</param>
        /// <returns>The formatted error message.</returns>
        internal static string ERR1000(string errorMessage) =>
            $"Error message: {errorMessage}";
    }
}