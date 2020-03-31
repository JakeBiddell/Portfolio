using HousesProject.DataAccess.Storage;
using System.IO;
using System.Threading.Tasks;

namespace HousesProject.DataAccess
{
    public class HousesStorage : IStorage
    {
        public void DeleteFile(string fileName)
            => Factory.Storage.DeleteFile(fileName);

        public Task<MemoryStream> GetFile(string fileName)
            => Factory.Storage.GetFile(fileName);

        public void SaveFile(string fileName, string contentType, Stream stream)
            => Factory.Storage.SaveFile(fileName, contentType, stream);
    }
}
