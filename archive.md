---
layout: default
title: Arquivo
description: "Todos os posts do blog de Beto Oliveira, organizados por mês e ano, de arquitetura de software e e-commerce aos experimentos com IA."
bodyClass: editorial-archive-page
---

<div class="editorial-archive">
  <header class="editorial-archive__intro">
    <h1>Arquivo</h1>
    <p>Todos os posts por mês e ano</p>
  </header>
  <div class="editorial-archive__months">
    {% assign months = site.posts | group_by_exp: 'post', "post.date | date: '%Y-%m'" %}
    {% for month in months %}
      {% assign first_post = month.items | first %}
      <section>
        <h2>{% include locale-date.html date=first_post.date format="%B de %Y" lang="br" %}</h2>
        <ul>
          {% for post in month.items %}
            <li><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></li>
          {% endfor %}
        </ul>
      </section>
    {% endfor %}
  </div>
</div>
