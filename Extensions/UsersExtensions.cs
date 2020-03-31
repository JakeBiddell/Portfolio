using HousesProject.Models.DbModels;
using HousesProject.Models.UiModels;

namespace HousesProject.Extensions
{
    public static class UsersExtensions
    {
        public static UserModel ToUiModel(this User user)
            => new UserModel()
            {
                ID = user.ID,
                Username = user.Username,
                FirstName = user.FirstName,
                LastName = user.LastName,
                Address = user.Address
            };
    }
}
