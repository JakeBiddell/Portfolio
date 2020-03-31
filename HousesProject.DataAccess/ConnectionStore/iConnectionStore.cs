namespace HousesProject.DataAccess.ConnectionStore
{
    internal interface IConnectionStore
    {
        string GetConnectionString(string identifier);
    }
}