using Microsoft.VisualStudio.TestTools.UnitTesting;
using TingenWebService.Core.Trove;

namespace TingenWebService.Tests.Core.Trove
{
    [TestClass]
    public class RunningLogTests : TestBase
    {
        [TestMethod]
        public void ParseRequest_IncludesHeaderAndRequest()
        {
            var result = RunningLog.ParseRequest("_OpenIncident");

            StringAssert.Contains(result, "**PARSE REQUEST**");
            StringAssert.Contains(result, "Request: _OpenIncident");
        }

        [TestMethod]
        public void TranslateFormId_IncludesHeaderFormIdAndFormName()
        {
            var result = RunningLog.TranslateFormId("123", "OpenIncident");

            StringAssert.Contains(result, "**TRANSLATE FORM**");
            StringAssert.Contains(result, "Form ID: `123` => Form Name: `OpenIncident`");
        }
    }
}
