using System.ComponentModel.DataAnnotations;

namespace HousesProject.Models.DbModels
{
    public class User
    {
        [Key]
        public string ID { get; set; }
        public string Username { get; set; }
        public string PasswordHash { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }

        public Address Address { get; set; }
    }
}
