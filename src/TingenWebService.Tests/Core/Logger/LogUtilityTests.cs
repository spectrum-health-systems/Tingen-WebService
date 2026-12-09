using System;
using System.IO;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using TingenWebService.Core.Logger;

namespace TingenWebService.Tests.Core.Logger
{
    [TestClass]
    public class LogUtilityTests : TestBase
    {
        private string _root;

        [TestInitialize]
        public void SetUp() => _root = Path.Combine(Path.GetTempPath(), Guid.NewGuid().ToString("N"));

        [TestCleanup]
        public void TearDown()
        {
            if (Directory.Exists(_root))
            {
                Directory.Delete(_root, true);
            }
        }

        [DataTestMethod]
        [DataRow(@"C:\src\Core\Avatar\AvatarOptionObject.cs", "AvatarOptionObject")]
        [DataRow("C:/src/Core/Avatar/AvatarOptionObject.cs", "AvatarOptionObject")]
        [DataRow("AvatarOptionObject.cs", "AvatarOptionObject")]
        public void GetClassName_ReturnsFileNameWithoutExtension(string classPath, string expected)
        {
            var result = LogUtility.GetClassName(classPath);

            Assert.AreEqual(expected, result);
        }

        [TestMethod]
        public void WriteLocal_CreatesMissingFolderAndWritesContent()
        {
            var folder = Path.Combine(_root, "nested");

            LogUtility.WriteLocal(folder, "test.log", "hello");

            Assert.AreEqual("hello", File.ReadAllText(Path.Combine(folder, "test.log")));
        }

        [TestMethod]
        public void WriteLocal_OverwritesExistingContent()
        {
            LogUtility.WriteLocal(_root, "test.log", "first");
            LogUtility.WriteLocal(_root, "test.log", "second");

            Assert.AreEqual("second", File.ReadAllText(Path.Combine(_root, "test.log")));
        }

        [TestMethod]
        public void AppendLocal_AppendsToExistingContent()
        {
            LogUtility.AppendLocal(_root, "test.log", "first");
            LogUtility.AppendLocal(_root, "test.log", "second");

            Assert.AreEqual("firstsecond", File.ReadAllText(Path.Combine(_root, "test.log")));
        }
    }
}
