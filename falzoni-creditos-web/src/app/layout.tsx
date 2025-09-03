import "./globals.css";
import { Box, AppBar, Toolbar, Typography, Container, Link, Divider, Stack } from "@mui/material";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AppBar position="static" sx={{ backgroundColor: '#85ee97cb', color: '#004d0dff' }}>
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Falzoni Créditos
            </Typography>
          </Toolbar>
        </AppBar>
        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          {children}
        </Box>
        <Box
          component="footer"
          sx={{
            backgroundColor: '#f5f5f5',
            borderTop: '1px solid #e0e0e0',
            mt: 'auto',
            py: 3,
          }}
        >
          <Container maxWidth="lg">
              <Typography variant="body2" color="text.secondary">
                © 2025 Falzoni Créditos. Todos os direitos reservados.
              </Typography>
          </Container>
        </Box>
              </body>
    </html>
  );
}
