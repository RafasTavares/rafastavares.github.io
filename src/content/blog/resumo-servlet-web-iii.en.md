---
title: "Servlet Class Notes - WEB III"
description: "Study notes on Servlets, containers, and the servers that support them."
pubDate: 2015-02-10T21:00:00
lang: en
translationKey: resumo-servlet-web-iii
tags: ["studies", "java"]
---

A Servlet is an interface defined in the `javax.servlet` package, used to extend a server's functionality. A servlet container is the environment that hosts servlets inside a web server, responsible for generating dynamic Java pages for the user. Each servlet is a Java class with specific lifecycle elements, and the container's main job is to route requests to the right servlet, where the JVM processes them.

**Some servers that support servlets:**
* [Tomcat](http://tomcat.apache.org/) — setting up and running a basic application
* Glassfish
* Resin — has an open-source (AS) version
* Jetty — used to be JBoss's servlet container
* IBM WebSphere
* WebLogic Server (Oracle)
* IIS — needs add-ons to deploy servlet applications
* iPlanet Web Server (Oracle)
* Jaminid
* Enhydra

[A few more open-source Java web servers](http://java-source.net/open-source/web-servers)

While a web container is essentially an environment that manages servlets, a server application is a server that bundles a web container, an EJB container, JDBC, and more, forming a full Java EE (Enterprise Edition) environment.
