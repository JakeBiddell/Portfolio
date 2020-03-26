using HousesProject.Models.DbModels;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;
using System;
using System.Web.Http.Filters;

namespace HousesProject.Controllers
{
    [AuthorizationFilter]
    public class MasterController : ControllerBase
    {
        public Session session;

        public ActionResult JSONResult<T>(Func<T> action)
        {
            try
            {
                if (action.GetType() == typeof(Func<JArray>) || action.GetType() == typeof(Func<JObject>))
                    return Content(action().ToString(), "application/json");
                return Content(JsonConvert.SerializeObject(action()));
            }
            catch (Exception ex)
            {
                Response.StatusCode = 500;
                return Content(ex.Message);
            }
        }

        public ActionResult SuccessfulResult(object returnObject = null)
            => Content(JsonConvert.SerializeObject(returnObject));

        public ActionResult FailedResult(object returnObject = null)
        {
            Response.StatusCode = 422;
            return Content(JsonConvert.SerializeObject(returnObject));
        }
    }
}