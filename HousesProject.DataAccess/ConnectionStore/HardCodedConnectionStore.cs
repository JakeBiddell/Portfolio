using System.Collections.Generic;

namespace HousesProject.DataAccess.ConnectionStore
{
    internal class HardCodedConnectionStore : IConnectionStore
    {
        private static Dictionary<string, string> store;

        internal HardCodedConnectionStore()
        {
            store = new Dictionary<string, string>();
            store.Add("dbConnection", @"Data Source=ISUPPLY-LT54\ISUPPLYLOCAL;User ID=ApiConnection;Password=640cdeeace2440e5be41c67dfdef9dbf6c3a1c1b862834cc3cba5ee8e0d2d922;initial catalog=HousesDB;Integrated Security=false;");
            store.Add("storageConnection", "DefaultEndpointsProtocol=https;AccountName=housesstorage;AccountKey=k0cqQ9SSJQpU/6jmXklLANX1RacYzjRax8vuTj+zqYeP66DjjUbcvbgLKv41PFehZynvmk12ytSlzWlWM5Odmg==;EndpointSuffix=core.windows.net");
        }

        public string GetConnectionString(string identifier)
            => store[identifier];
    }
}
