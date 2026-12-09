using System;
using System.IO;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using TingenWebService.Du;

namespace TingenWebService.Tests.Du
{
    [TestClass]
    public class DuJsonTests : TestBase
    {
        public class Sample
        {
            public string Name { get; set; }
            public int Count { get; set; }
        }

        private string _filePath;

        [TestInitialize]
        public void SetUp() => _filePath = Path.Combine(Path.GetTempPath(), $"{Guid.NewGuid():N}.json");

        [TestCleanup]
        public void TearDown()
        {
            if (File.Exists(_filePath))
            {
                File.Delete(_filePath);
            }
        }

        [TestMethod]
        public void ExportFile_ThenImportFile_RoundTripsObject()
        {
            DuJson.ExportFile(new Sample { Name = "Tingen", Count = 3 }, _filePath);

            var result = DuJson.ImportFile<Sample>(_filePath);

            Assert.AreEqual("Tingen", result.Name);
            Assert.AreEqual(3, result.Count);
        }

        [TestMethod]
        public void ExportFile_PrettyJson_WritesIndentedContent()
        {
            DuJson.ExportFile(new Sample { Name = "Tingen", Count = 3 }, _filePath, true);

            StringAssert.Contains(File.ReadAllText(_filePath), Environment.NewLine);
        }

        [TestMethod]
        public void ExportFile_NotPrettyJson_WritesSingleLine()
        {
            DuJson.ExportFile(new Sample { Name = "Tingen", Count = 3 }, _filePath, false);

            Assert.IsFalse(File.ReadAllText(_filePath).Contains(Environment.NewLine));
        }

        [TestMethod]
        public void ImportFile_MissingFile_ThrowsFileNotFoundException()
        {
            Assert.ThrowsException<FileNotFoundException>(() => DuJson.ImportFile<Sample>(_filePath));
        }
    }
}
