using HousesProject.BusinessLogic;
using HousesProject.Models.DbModels;
using HousesProject.Models.UiModels;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Linq;

namespace HousesProject.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PropertiesController : MasterController
    {
        PropertyLogic logic = new PropertyLogic();

        [HttpPost("Add")]
        public void AddHouse()
            => logic.AddProperty(
                model: JsonConvert.DeserializeObject<AddPropertyModel>(Request.Form["data"]),
                user: session.user,
                files: Request.Form.Files.Where(x => x.ContentType != "application/json").ToList()
                );

        [HttpGet("GetThread")]
        public ActionResult GetThread()
            => JSONResult(() => logic.GetProperties());
    }
}
