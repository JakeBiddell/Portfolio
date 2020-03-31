using HousesProject.DataAccess.ConnectionStore;
using HousesProject.DataAccess.Storage;

namespace HousesProject.DataAccess
{
    internal static class Factory
    {
        public static IConnectionStore ConnectionStore => new HardCodedConnectionStore();
        public static IStorage Storage => new AzureStorage();
    }
}