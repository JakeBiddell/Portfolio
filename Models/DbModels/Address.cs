using System.ComponentModel.DataAnnotations;

namespace HousesProject.Models.DbModels
{
    public class Address
    {
        [Key]
        public string ID { get; set; }
        public string Number { get; set; }
        public string Street { get; set; }
        public string Town { get; set; }
        public string City { get; set; }
        public string County { get; set; }
        public string Postcode { get; set; }
    }
}
