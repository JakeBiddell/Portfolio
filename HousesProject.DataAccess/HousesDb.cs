using HousesProject.Models.DbModels;
using Microsoft.EntityFrameworkCore;

namespace HousesProject.DataAccess
{
    public class HousesDB : DbContext
    {
        protected override void OnConfiguring(DbContextOptionsBuilder options)
            => options.UseSqlServer(@"Data Source=ISUPPLY-LT54\ISUPPLYLOCAL;User ID=ApiConnection;Password=640cdeeace2440e5be41c67dfdef9dbf6c3a1c1b862834cc3cba5ee8e0d2d922;initial catalog=HousesDB;Integrated Security=false;");

        public DbSet<User> Users { get; set; }
        public DbSet<Address> Addresses { get; set; }
        public DbSet<Property> Properties { get; set; }
    }
}