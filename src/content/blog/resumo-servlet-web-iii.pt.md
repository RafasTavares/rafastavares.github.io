---
title: "Resumo aula servlet WEB III"
description: "Anotações de estudo sobre Servlets, containers e servidores que os suportam."
pubDate: 2015-02-10T21:00:00
lang: pt
translationKey: resumo-servlet-web-iii
tags: ["estudos", "java"]
---

Servlet é uma interface definida no pacote `javax.servlet`, usada para estender as funcionalidades de um servidor. Um servlet container é o recipiente para servlets dentro de um servidor web, responsável por gerar páginas Java dinâmicas para o usuário. Cada servlet é uma classe Java com elementos específicos, e a principal função do container é encaminhar as solicitações para o servlet, onde a JVM irá processá-las.

**Alguns servidores que suportam servlets:**
* [Tomcat](http://tomcat.apache.org/) — configurando e rodando uma aplicação básica
* Glassfish
* Resin — possui uma versão open source (AS)
* Jetty — já foi utilizado como servlet container do JBoss
* IBM WebSphere
* WebLogic Server (Oracle)
* IIS — precisa de add-ons para deploy de aplicações servlet
* iPlanet Web Server (Oracle)
* Jaminid
* Enhydra

[Mais alguns web servers open source em Java](http://java-source.net/open-source/web-servers)

Enquanto um web container é essencialmente um ambiente que controla servlets, um server application é um servidor que contém um web container, um EJB container, JDBC, entre outros, formando um ambiente Java EE (Enterprise Edition).
