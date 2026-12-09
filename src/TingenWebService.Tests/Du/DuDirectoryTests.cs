using System;
using System.IO;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using TingenWebService.Du;

namespace TingenWebService.Tests.Du
{
    [TestClass]
    public class DuDirectoryTests : TestBase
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

        [TestMethod]
        public void ForceExist_MissingDirectory_CreatesIt()
        {
            DuDirectory.ForceExist(_root);

            Assert.IsTrue(Directory.Exists(_root));
        }

        [TestMethod]
        public void ForceExist_MissingNestedDirectory_CreatesParentsToo()
        {
            var nested = Path.Combine(_root, "a", "b");

            DuDirectory.ForceExist(nested);

            Assert.IsTrue(Directory.Exists(nested));
        }

        [TestMethod]
        public void ForceExist_ExistingDirectory_KeepsExistingFiles()
        {
            Directory.CreateDirectory(_root);
            var file = Path.Combine(_root, "keep.txt");
            File.WriteAllText(file, "data");

            DuDirectory.ForceExist(_root);

            Assert.IsTrue(File.Exists(file));
        }
    }
}
