namespace HousesProject.Models.DbModels
{
    public class Session
    {
        public string Token { get; set; }
        public bool isLoggedIn { get; set; }
        public User user { get; set; }
    }
}
