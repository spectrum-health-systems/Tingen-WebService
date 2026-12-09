using System.Reflection;
using System.Web.Services;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace TingenWebService.Tests
{
    [TestClass]
    public class TingenWebServiceTests : TestBase
    {
        [TestMethod]
        public void GetVersion_ReturnsVersionPrefixedWithVersionKeyword()
        {
            var service = new TingenWebService();

            var result = service.GetVersion();

            StringAssert.StartsWith(result, "VERSION ");
        }

        [TestMethod]
        public void GetVersion_ReturnsAssemblyVersion()
        {
            var service = new TingenWebService();
            var expected = $"VERSION {typeof(TingenWebService).Assembly.GetName().Version}";

            var result = service.GetVersion();

            Assert.AreEqual(expected, result);
        }

        [TestMethod]
        public void GetVersion_IsExposedAsWebMethod()
        {
            var method = typeof(TingenWebService).GetMethod(nameof(TingenWebService.GetVersion));

            Assert.IsNotNull(method.GetCustomAttribute<WebMethodAttribute>());
        }

        [TestMethod]
        public void RunScript_IsExposedAsWebMethod()
        {
            var method = typeof(TingenWebService).GetMethod(nameof(TingenWebService.RunScript));

            Assert.IsNotNull(method.GetCustomAttribute<WebMethodAttribute>());
        }
    }
}
