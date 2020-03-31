using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace HousesProject.Models.DbModels
{
    public class Property
    {
        [Key]
        public string ID { get; set; }
        public string Title { get; set; }
        public string Description { get; set; }

        public Address Address { get; set; }
        public User Owner { get; set; }
        public List<Image> Images { get; set; }
    }
}
