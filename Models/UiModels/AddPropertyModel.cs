using HousesProject.Models.DbModels;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.IO;
using System.Text;
using System.Web;

namespace HousesProject.Models.UiModels
{
    public class AddPropertyModel
    {
        public string ID { get; set; }
        public string Title { get; set; }
        public string Description { get; set; }
        public IEnumerable<IFormFile> Images { get; set; }
        public Address Address { get; set; }
        public UserModel Owner { get; set; }
    }
}
