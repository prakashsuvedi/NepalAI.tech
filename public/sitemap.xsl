<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="en">
      <head>
        <title>XML Sitemap – NepalAI.tech</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
        <meta name="robots" content="noindex, follow"/>
        <style>
          :root { color-scheme: light dark; }
          * { box-sizing: border-box; }
          body {
            margin: 0;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
            background: #f4f7fb;
            color: #0b2244;
            line-height: 1.5;
          }
          header {
            background: linear-gradient(135deg, #071225 0%, #0a3572 100%);
            color: #ffffff;
            padding: 28px 20px;
          }
          .wrap { max-width: 1200px; margin: 0 auto; }
          h1 { margin: 0 0 6px; font-size: 24px; font-weight: 700; letter-spacing: -0.02em; }
          header p { margin: 0; color: #cfe1f9; font-size: 14px; }
          .stats {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            margin-top: 16px;
          }
          .stat {
            background: rgba(255, 255, 255, 0.12);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 10px;
            padding: 8px 14px;
            font-size: 13px;
          }
          .stat strong { color: #ffffff; }
          .links { margin-top: 14px; display: flex; flex-wrap: wrap; gap: 14px; font-size: 13px; }
          .links a { color: #93c5fd; text-decoration: none; font-weight: 600; }
          .links a:hover { text-decoration: underline; }
          main { padding: 24px 20px 48px; }
          .card {
            background: #ffffff;
            border: 1px solid #d6e4f7;
            border-radius: 14px;
            overflow: hidden;
            box-shadow: 0 4px 20px rgba(10, 37, 78, 0.06);
          }
          .table-wrap { overflow-x: auto; }
          table { width: 100%; border-collapse: collapse; min-width: 680px; }
          th {
            text-align: left;
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 0.06em;
            color: #496991;
            background: #eef5ff;
            padding: 12px 14px;
            border-bottom: 1px solid #d6e4f7;
          }
          td {
            padding: 11px 14px;
            font-size: 13px;
            border-bottom: 1px solid #edf2fa;
            vertical-align: top;
          }
          tr:hover td { background: #f8fbff; }
          td a { color: #0e63e5; text-decoration: none; font-weight: 500; word-break: break-all; }
          td a:hover { text-decoration: underline; }
          .meta { color: #4a6382; font-size: 12px; white-space: nowrap; }
          .prio { font-weight: 700; color: #0a3572; }
          .badge {
            display: inline-block;
            font-size: 11px;
            padding: 2px 6px;
            margin: 2px 4px 0 0;
            border-radius: 4px;
            background: #e8f1fd;
            color: #0a3572;
            font-weight: 600;
          }
          .img-note { display: block; margin-top: 3px; font-size: 11px; color: #5b7290; }
          footer { text-align: center; font-size: 12px; color: #5b7290; padding: 16px; }
        </style>
      </head>
      <body>
        <header>
          <div class="wrap">
            <h1>NepalAI.tech XML Sitemap</h1>
            <p>Search engine &amp; AI discovery sitemap listing canonical bilingual URLs, hreflang alternates, and image metadata.</p>
            <div class="stats">
              <div class="stat">Total URLs: <strong><xsl:value-of select="count(sitemap:urlset/sitemap:url)"/></strong></div>
              <div class="stat">Images Indexed: <strong><xsl:value-of select="count(sitemap:urlset/sitemap:url/image:image)"/></strong></div>
              <div class="stat">Hreflang Links: <strong><xsl:value-of select="count(sitemap:urlset/sitemap:url/xhtml:link)"/></strong></div>
            </div>
            <div class="links">
              <a href="/">← Home</a>
              <a href="/feed.xml">RSS Feed</a>
              <a href="/llms.txt">llms.txt</a>
              <a href="/llms-full.txt">llms-full.txt</a>
              <a href="/robots.txt">robots.txt</a>
            </div>
          </div>
        </header>
        <main>
          <div class="wrap">
            <div class="card">
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>URL</th>
                      <th>Priority</th>
                      <th>Change Freq</th>
                      <th>Languages</th>
                      <th>Last Modified</th>
                    </tr>
                  </thead>
                  <tbody>
                    <xsl:for-each select="sitemap:urlset/sitemap:url">
                      <xsl:sort select="sitemap:priority" order="descending" data-type="number"/>
                      <tr>
                        <td>
                          <a>
                            <xsl:attribute name="href">
                              <xsl:value-of select="sitemap:loc"/>
                            </xsl:attribute>
                            <xsl:value-of select="sitemap:loc"/>
                          </a>
                          <xsl:if test="image:image">
                            <span class="img-note">Image: <xsl:value-of select="image:image/image:title"/></span>
                          </xsl:if>
                        </td>
                        <td class="meta prio"><xsl:value-of select="sitemap:priority"/></td>
                        <td class="meta"><xsl:value-of select="sitemap:changefreq"/></td>
                        <td>
                          <xsl:for-each select="xhtml:link">
                            <span class="badge"><xsl:value-of select="@hreflang"/></span>
                          </xsl:for-each>
                        </td>
                        <td class="meta"><xsl:value-of select="substring(sitemap:lastmod, 1, 19)"/></td>
                      </tr>
                    </xsl:for-each>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
        <footer>Generated dynamically by NepalAI.tech SEO Engine · Valid XML Sitemap 0.9 with xhtml:link &amp; image:image extensions.</footer>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
