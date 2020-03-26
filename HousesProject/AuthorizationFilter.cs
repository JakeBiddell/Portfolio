using HousesProject.BusinessLogic;
using HousesProject.Controllers;
using Microsoft.AspNetCore.Mvc.Filters;

namespace HousesProject
{
    public class AuthorizationFilter : ActionFilterAttribute
    {
        private SessionStore store = new SessionStore();

        public override void OnActionExecuting(ActionExecutingContext context)
        {
            ((MasterController)context.Controller).session = context.HttpContext.Request.Headers.ContainsKey("AccessToken")
                ? store.GetSession(context.HttpContext.Request.Headers["AccessToken"])
                : store.CreateSession();

            base.OnActionExecuting(context);
        }

        public override void OnActionExecuted(ActionExecutedContext context)
        {
            context.HttpContext.Response.Headers.Add("AccessToken", ((MasterController)context.Controller).session.Token);
            base.OnActionExecuted(context);
        }
    }
}