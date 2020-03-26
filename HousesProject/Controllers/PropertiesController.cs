using HousesProject.DataAccess;
using HousesProject.Models.DbModels;
using HousesProject.Models.UiModels;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;

namespace HousesProject.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PropertiesController : MasterController
    {
        private readonly HousesDB db = new HousesDB();

        [HttpGet]
        public ActionResult<IEnumerable<string>> Get()
        {
            return new string[] { "value1", "value2" };
        }

        [HttpPost("Add")]
        public void AddHouse(PropertyModel model)
        {
            db.Properties.Add(new Property()
            {
                ID = new Guid().ToString(),
                Owner = session.user,
                Address = model.Address,
                Title = model.Title,
                Description = model.Description
            });
            db.SaveChanges();
        }
    }
}
