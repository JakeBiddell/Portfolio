using HousesProject.Models.DbModels;
using Microsoft.EntityFrameworkCore;

namespace HousesProject.DataAccess
{
    public class HousesDB : DbContext
    {
        protected override void OnConfiguring(DbContextOptionsBuilder options)
            => options.UseSqlServer(Factory.ConnectionStore.GetConnectionString("dbConnection"));

        public DbSet<User> Users { get; set; }
        public DbSet<Address> Addresses { get; set; }
        public DbSet<Property> Properties { get; set; }
    }
}