namespace HousesProject.Models.Enums.Results
{
    public enum RegisterUserResult
    {
        Success = 0,
        UserNameTaken = 1,
        Failed = 2,
        PasswordNull = 3,
        UserNameNull = 4,
        PasswordTooShort = 5,
        NoNumeric = 6,
        NoSpecial = 7,
        NoUpper = 8,
        NoLower = 9
    }
}
