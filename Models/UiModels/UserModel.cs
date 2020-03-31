using HousesProject.Models.DbModels;

namespace HousesProject.Models.UiModels
{
    public class UserModel
    {
        public string ID { get; set; }
        public string Username { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }

        public Address Address { get; set; }
    }
}
