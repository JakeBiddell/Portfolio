using System;
using System.Security.Cryptography.X509Certificates;

namespace HousesProject.BusinessLogic.Security
{
    public class TokenProvidor
    {
        X509Certificate2 certificate = new X509Certificate2();

        public TokenProvidor(X509Certificate2 certificate)
        {
            this.certificate = certificate;
        }

    }
}
