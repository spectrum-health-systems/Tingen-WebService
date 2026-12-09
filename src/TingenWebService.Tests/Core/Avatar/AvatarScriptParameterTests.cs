using Microsoft.VisualStudio.TestTools.UnitTesting;
using TingenWebService.Core.Avatar;

namespace TingenWebService.Tests.Core.Avatar
{
    [TestClass]
    public class AvatarScriptParameterTests : TestBase
    {
        // The failure branch of WasSent() is not tested: it writes a primeval log to C:\Tingen_Data.
        [DataTestMethod]
        [DataRow("_OpenIncident")]
        [DataRow("catchoptionobject")]
        [DataRow("  padded  ")]
        public void WasSent_WithScriptParameter_ReturnsTrue(string scriptParameter)
        {
            var result = AvatarScriptParameter.WasSent(scriptParameter);

            Assert.IsTrue(result);
        }
    }
}
