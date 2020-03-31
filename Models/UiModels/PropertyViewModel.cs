using HousesProject.Models.DbModels;
using System;
using System.Collections.Generic;
using System.Text;

namespace HousesProject.Models.UiModels
{
    public class PropertyViewModel
    {
        public string ID { get; set; }
        public string Title { get; set; }
        public string Description { get; set; }

        public Address Address { get; set; }
        public string[] Images { get; set; }
    }
}
