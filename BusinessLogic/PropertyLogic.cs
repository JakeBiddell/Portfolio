using HousesProject.DataAccess;
using HousesProject.Models.DbModels;
using HousesProject.Models.UiModels;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;

namespace HousesProject.BusinessLogic
{
    public class PropertyLogic
    {
        private readonly HousesDB db = new HousesDB();

        public void AddProperty(AddPropertyModel model, User user, List<IFormFile> files)
        {
            string guid = Guid.NewGuid().ToString();
            Property property = new Property()
            {
                ID = guid,
                Owner = db.Users.Where(x => x.ID == user.ID).FirstOrDefault(),
                Address = model.Address,
                Title = model.Title,
                Description = model.Description,
                Images = UploadImages(files, guid).ToList()
            };
            db.Properties.Add(property);
            db.SaveChanges();
        }

        private IEnumerable<Image> UploadImages(List<IFormFile> files, string propertyID)
        {
            HousesStorage storage = new HousesStorage();
            foreach (IFormFile file in files)
            {
                string guid = Guid.NewGuid().ToString();
                using (var stream = new MemoryStream())
                {
                    file.CopyTo(stream);
                    storage.SaveFile(
                        fileName: $"{propertyID}/{guid}",
                        contentType: file.ContentType,
                        stream: stream);
                }
                yield return new Image() { ID = guid };
            }
        }

        public List<PropertyViewModel> GetProperties()
            => db.Properties.Select(x => new PropertyViewModel()
            {
                ID = x.ID,
                Address = x.Address,
                Description = x.Description,
                Title = x.Title,
                Images = x.Images.Select(y => y.ID).ToArray()
            }).ToList();
    }
}
