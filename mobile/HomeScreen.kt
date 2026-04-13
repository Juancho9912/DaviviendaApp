package com.davivienda.modosencillo.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.davivienda.modosencillo.ui.theme.*

@Composable
fun HomeScreen(
    onSendMoney: () -> Unit,
    onPayBills: () -> Unit
) {
    Scaffold(
        bottomBar = { SimpleBottomNavigation() }
    ) { padding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(padding)
                .padding(24.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column {
                    Text("Hola, Usuario", style = MaterialTheme.typography.bodyLarge)
                    Text("Modo Sencillo", style = MaterialTheme.typography.headlineLarge, fontWeight = FontWeight.Black)
                }
                Surface(
                    color = DaviviendaBlueLight,
                    shape = RoundedCornerShape(50.dp)
                ) {
                    Row(modifier = Modifier.padding(horizontal = 16.dp, vertical = 8.dp), verticalAlignment = Alignment.CenterVertically) {
                        Icon(Icons.Default.Visibility, contentDescription = null, modifier = Modifier.size(20.dp))
                        Spacer(Modifier.width(8.dp))
                        Text("Activo", fontWeight = FontWeight.Bold)
                    }
                }
            }

            Spacer(Modifier.height(32.dp))

            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(40.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White),
                elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
            ) {
                Column(
                    modifier = Modifier.padding(32.dp).fillMaxWidth(),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    Text("Mi saldo disponible", style = MaterialTheme.typography.titleLarge, color = DaviviendaGray)
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text("$ 1.500.000", style = MaterialTheme.typography.displayLarge.copy(fontSize = 48.sp), color = DaviviendaRed)
                        Spacer(Modifier.width(12.dp))
                        IconButton(onClick = {}) { Icon(Icons.Default.Visibility, "Ver saldo") }
                    }
                }
            }

            Spacer(Modifier.height(32.dp))

            SimpleMenuButton(
                icon = Icons.Default.AccountBalanceWallet,
                title = "Ver cuánto dinero tengo",
                subtitle = "Revisar mis cuentas y ahorros",
                onClick = {}
            )
            Spacer(Modifier.height(24.dp))
            SimpleMenuButton(
                icon = Icons.Default.Receipt,
                title = "Pagar mis recibos",
                subtitle = "Luz, agua, gas y otros servicios",
                onClick = onPayBills
            )
            Spacer(Modifier.height(24.dp))
            SimpleMenuButton(
                icon = Icons.Default.Send,
                title = "Enviar dinero a alguien",
                subtitle = "Transferir a amigos o familiares",
                onClick = onSendMoney
            )
        }
    }
}

@Composable
fun SimpleMenuButton(
    icon: ImageVector,
    title: String,
    subtitle: String,
    onClick: () -> Unit
) {
    Card(
        onClick = onClick,
        modifier = Modifier.fillMaxWidth().heightIn(min = 120.dp),
        shape = RoundedCornerShape(32.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        elevation = CardDefaults.cardElevation(defaultElevation = 4.dp)
    ) {
        Row(
            modifier = Modifier.padding(24.dp).fillMaxSize(),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Surface(
                modifier = Modifier.size(80.dp),
                shape = RoundedCornerShape(16.dp),
                color = DaviviendaRed.copy(alpha = 0.05f)
            ) {
                Box(contentAlignment = Alignment.Center) {
                    Icon(icon, null, modifier = Modifier.size(48.dp), tint = DaviviendaRed)
                }
            }
            Spacer(Modifier.width(24.dp))
            Column {
                Text(title, style = MaterialTheme.typography.titleLarge, fontWeight = FontWeight.Bold)
                Text(subtitle, style = MaterialTheme.typography.bodyLarge, color = DaviviendaGray)
            }
        }
    }
}

@Composable
fun SimpleBottomNavigation() {
    NavigationBar(
        containerColor = Color.White,
        tonalElevation = 8.dp,
        modifier = Modifier.height(100.dp)
    ) {
        NavigationBarItem(
            selected = true,
            onClick = {},
            icon = { Icon(Icons.Default.Home, null, Modifier.size(32.dp)) },
            label = { Text("Inicio", fontSize = 18.sp, fontWeight = FontWeight.Bold) }
        )
        NavigationBarItem(
            selected = false,
            onClick = {},
            icon = { Icon(Icons.Default.History, null, Modifier.size(32.dp)) },
            label = { Text("Movimientos", fontSize = 18.sp, fontWeight = FontWeight.Bold) }
        )
        NavigationBarItem(
            selected = false,
            onClick = {},
            icon = { Icon(Icons.Default.SupportAgent, null, Modifier.size(32.dp)) },
            label = { Text("Ayuda", fontSize = 18.sp, fontWeight = FontWeight.Bold) }
        )
    }
}
