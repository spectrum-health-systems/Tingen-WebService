using Microsoft.VisualStudio.TestTools.UnitTesting;
using ScriptLinkStandard.Objects;
using TingenWebService.Core.Avatar;

namespace TingenWebService.Tests.Core.Avatar
{
    [TestClass]
    public class AvatarOptionObjectTests : TestBase
    {
        // The failure branch of WasSent() is not tested: it writes a primeval log to C:\Tingen_Data.
        [TestMethod]
        public void WasSent_WithOptionObject_ReturnsTrue()
        {
            var result = AvatarOptionObject.WasSent(new OptionObject2015());

            Assert.IsTrue(result);
        }

        [TestMethod]
        public void Build_KeepsSentOptionObjectReference()
        {
            var sent = new OptionObject2015 { OptionId = "123" };

            var result = AvatarOptionObject.Build(sent);

            Assert.AreSame(sent, result.SentOptionObject);
        }

        [TestMethod]
        public void Build_CreatesWorkerCopyThatMatchesSentOptionObject()
        {
            var sent = new OptionObject2015 { OptionId = "123", OptionUserId = "USER" };

            var result = AvatarOptionObject.Build(sent);

            Assert.AreNotSame(sent, result.WorkerOptionObject);
            Assert.AreEqual("123", result.WorkerOptionObject.OptionId);
            Assert.AreEqual("USER", result.WorkerOptionObject.OptionUserId);
        }

        [TestMethod]
        public void Build_ChangingWorkerDoesNotChangeSentOptionObject()
        {
            var sent = new OptionObject2015 { OptionId = "123" };

            var result = AvatarOptionObject.Build(sent);
            result.WorkerOptionObject.OptionId = "456";

            Assert.AreEqual("123", sent.OptionId);
        }

        [TestMethod]
        public void Build_LeavesCompleteOptionObjectNull()
        {
            var result = AvatarOptionObject.Build(new OptionObject2015());

            Assert.IsNull(result.CompleteOptionObject);
        }
    }
}
