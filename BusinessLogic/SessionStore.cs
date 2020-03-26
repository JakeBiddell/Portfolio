using HousesProject.Models;
using HousesProject.Models.DbModels;
using System;
using System.Collections.Generic;

namespace HousesProject.BusinessLogic
{
    public class SessionStore
    {
        private static readonly Dictionary<string, Session> store = new Dictionary<string, Session>();
        private static readonly Random random = new Random();

        public Session CreateSession()
        {
            Session session = new Session();
            session.Token = CreateToken();
            store.Add(session.Token, session);
            return session;
        }

        public Session GetSession(string token)
            => token == "" || !store.ContainsKey(token) ? CreateSession() : store[token];

        private string CreateToken()
        {
            string result = string.Empty;
            for (int i = 0; i < 54; i++)
                result += Convert.ToChar(random.Next(33, 126));
            if (store.ContainsKey(result))
                return CreateToken();
            return result;
        }
    }
}