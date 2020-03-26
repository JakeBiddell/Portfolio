using HousesProject.DataAccess;
using HousesProject.Extensions;
using HousesProject.Models.DbModels;
using HousesProject.Models.Enums.Results;
using HousesProject.Models.UiModels;
using System;
using System.Linq;

namespace HousesProject.BusinessLogic
{
    public class UsersLogic
    {
        private readonly HousesDB db = new HousesDB();

        public RegisterUserResult Register(RegisterModel model)
        {
            try
            {
                if (model.Password.Count() < 8) return RegisterUserResult.PasswordTooShort;
                if (string.IsNullOrEmpty(model.UserName)) return RegisterUserResult.UserNameNull;
                if (string.IsNullOrEmpty(model.Password)) return RegisterUserResult.PasswordNull;
                if (!model.Password.ContainsNumber()) return RegisterUserResult.NoNumeric;
                if (!model.Password.ContainsLower()) return RegisterUserResult.NoLower;
                if (!model.Password.ContainsUpper()) return RegisterUserResult.NoUpper;
                if (!model.Password.ContainsSpecial()) return RegisterUserResult.NoSpecial;
                if (db.Users.Any(x => x.Username == model.Password)) return RegisterUserResult.UserNameTaken;
                db.Users.Add(new User()
                {
                    ID = Guid.NewGuid().ToString(),
                    Username = model.UserName,
                    PasswordHash = model.Password.ToHashedString()
                });
                
                db.SaveChanges();
                return RegisterUserResult.Success;
            }
            catch (Exception)
            {
                return RegisterUserResult.Failed;
            }
        }

        public LogInResult LogIn(LogInModel model, out User user)
        {
            user = null;
            if (model.Password == null) return LogInResult.NullUserName;
            if (model.UserName == null) return LogInResult.NullPassword;
            string hashedPassword = model.Password.ToHashedString();
            user = db.Users.Where(x =>
                    x.Username == model.UserName &&
                    x.PasswordHash == model.Password.ToHashedString())
                .FirstOrDefault();
            if (user == null) return LogInResult.InvalidLogIn;
            return LogInResult.Success;
        }

    }
}