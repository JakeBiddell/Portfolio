using HousesProject.BusinessLogic;
using HousesProject.Extensions;
using HousesProject.Models.DbModels;
using HousesProject.Models.Enums.Results;
using HousesProject.Models.UiModels;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace HousesProject.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UsersController : MasterController
    {
        private readonly UsersLogic usersLogic = new UsersLogic();

        [HttpPost("Register")]
        public ActionResult Register(RegisterModel model)
        {
            RegisterUserResult result = usersLogic.Register(model);
            switch (result) {
                case RegisterUserResult.Success:
                    return SuccessfulResult();
                default:
                    return FailedResult(result);
            }
        }

        [HttpPost("LogIn")]
        public ActionResult LogIn(LogInModel model)
        {
            if (session.user != null) return FailedResult(LogInResult.AlreadyLoggedIn);
            LogInResult result = usersLogic.LogIn(model, out User user);
            session.user = user;
            switch (result)
            {
                case LogInResult.Success:
                    return SuccessfulResult();
                default:
                    return FailedResult(result);
            }
        }

        [HttpGet("MyDetails")]
        public ActionResult GetMyDetails()
            => JSONResult(() => session.user.ToUiModel());
    }
}