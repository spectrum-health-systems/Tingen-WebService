using System;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using TingenWebService.Core.Utility;

namespace TingenWebService.Tests.Core.Utility
{
    [TestClass]
    public class TimeDurationTests : TestBase
    {
        [TestMethod]
        public void GetDuration_ReturnsElapsedTimeAndMilliseconds()
        {
            var result = TimeDuration.GetDuration("101500", "1000000", "103045", "1234567");

            Assert.AreEqual("00:15:45.0234567", result);
        }

        [TestMethod]
        public void GetDuration_SameStartAndEnd_ReturnsZeroDuration()
        {
            var result = TimeDuration.GetDuration("120000", "0000000", "120000", "0000000");

            Assert.AreEqual("00:00:00.0000000", result);
        }

        [TestMethod]
        public void GetDuration_InvalidTime_ThrowsFormatException()
        {
            Assert.ThrowsException<FormatException>(() => TimeDuration.GetDuration("bad", "0000000", "120000", "0000000"));
        }
    }
}
