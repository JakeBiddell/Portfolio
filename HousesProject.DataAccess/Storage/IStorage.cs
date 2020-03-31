using System.IO;
using System.Threading.Tasks;

namespace HousesProject.DataAccess.Storage
{
    internal interface IStorage
    {
        void SaveFile(string fileName, string contentType, Stream stream);
        Task<MemoryStream> GetFile(string fileName);
        void DeleteFile(string fileName);
    }
}
