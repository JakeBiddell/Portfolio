using Microsoft.WindowsAzure.Storage;
using Microsoft.WindowsAzure.Storage.Blob;
using System.IO;
using System.Threading.Tasks;

namespace HousesProject.DataAccess.Storage
{
    internal class AzureStorage : IStorage
    {
        private CloudStorageAccount GetCloudStorageAccount
            => CloudStorageAccount.Parse(Factory.ConnectionStore.GetConnectionString("storageConnection"));

        private CloudBlobClient GetCloudBlobClient
            => GetCloudStorageAccount.CreateCloudBlobClient();

        private CloudBlobContainer GetCloudBlobContainer
            => GetCloudBlobClient.GetContainerReference("housestoragecontainer");

        private CloudBlockBlob GetCloudBlockBlob(string fileName)
            => GetCloudBlobContainer.GetBlockBlobReference(fileName);


        public void SaveFile(string fileName, string contentType, Stream stream)
        {
            stream.Position = 0;
            CloudBlockBlob blob = GetCloudBlockBlob(fileName);
            blob.Properties.ContentType = contentType;
            blob.UploadFromStreamAsync(stream).Wait();
        }

        public async Task<MemoryStream> GetFile(string fileName)
        {
            CloudBlockBlob blob = GetCloudBlockBlob(fileName);
            MemoryStream stream = new MemoryStream();
            await blob.DownloadToStreamAsync(stream);
            return stream;
        }

        public void DeleteFile(string fileName)
        {
            CloudBlockBlob blob = GetCloudBlockBlob(fileName);
            blob.DeleteAsync();
        }
    }
}
