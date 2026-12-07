# queue

Filas e mensageria. O `service` depende da interface do produtor (`NotificacaoProducer`); a implementação fala com o broker. Consumidores ficam aqui também e só chamam o `service`. Esta versão só registra em log: troque a implementação pela do broker real (a URL e as credenciais ficam em `application.yml`, nunca no código) e deixe só um bean da interface.
