using System;
using System.Linq;
using System.Security.Cryptography;
using System.Text;

namespace HousesProject.Extensions
{
    public static class StringExtensions
    {
        private static readonly char[] numbers = { '0', '1', '2', '3', '4', '5', '6', '7', '8', '9' };
        private static readonly char[] specials = { '!', '”', '#', '$', '%', '&', '’', '(', ')', '*', '+', ',', '-', '.', '/', ':', ';', '<', '=', '>', '?', '@', '[', '\\', ']', '^', '_', '`', '{', '|', '}', '~', '}' };

        public static bool ContainsUpper(this string text)
            => text.Any(x => x.ToString() == x.ToString().ToUpper());

        public static bool ContainsLower(this string text)
            => text.Any(x => x.ToString() == x.ToString().ToLower());

        public static bool ContainsNumber(this string text)
            => text.Any(x => numbers.Contains(x));

        public static bool ContainsSpecial(this string text)
            => text.Any(x => specials.Contains(x));

        public static string ToHashedString(this string text)
        {
            string result = string.Empty;
            using (SHA1CryptoServiceProvider sha1 = new SHA1CryptoServiceProvider())
            {
                var sha1data = sha1.ComputeHash(Encoding.ASCII.GetBytes(text));
                result = Encoding.ASCII.GetString(sha1data);
            }
            return result;
        }
    }
}
