package com.davivienda.modosencillo.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.davivienda.modosencillo.ui.components.*
import com.davivienda.modosencillo.ui.theme.*

@Composable
fun SendMoneyWizard(
    onFinish: () -> Unit,
    onBack: () -> Unit
) {
    var step by remember { mutableStateOf(1) }
    
    Scaffold(
        topBar = { /* SimpleHeader("Davivienda", onBack = onBack) */ }
    ) { padding ->
        Column(modifier = Modifier.padding(padding).padding(24.dp)) {
            when (step) {
                1 -> ContactSelectionStep(onNext = { step = 2 })
                2 -> AmountEntryStep(onNext = { step = 3 })
                3 -> ConfirmationStep(onNext = { step = 4 })
                4 -> SuccessStep(onFinish = onFinish, onUndo = { step = 3 })
            }
        }
    }
}

@Composable
fun ContactSelectionStep(onNext: () -> Unit) {
    Column {
        Text("¿A quién quieres enviarle dinero?", style = MaterialTheme.typography.displayLarge.copy(fontSize = 32.sp), fontWeight = FontWeight.Black)
        Spacer(Modifier.height(16.dp))
        Text("Selecciona uno de tus contactos favoritos para continuar.", style = MaterialTheme.typography.bodyLarge, color = DaviviendaGray)
        
        Spacer(Modifier.height(32.dp))
        
        // Mock list of contacts
        repeat(3) {
            ContactCard(onNext)
            Spacer(Modifier.height(16.dp))
        }
    }
}

@Composable
fun ContactCard(onClick: () -> Unit) {
    Card(
        onClick = onClick,
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(32.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White)
    ) {
        Row(Modifier.padding(24.dp), verticalAlignment = Alignment.CenterVertically) {
            Surface(Modifier.size(80.dp), shape = RoundedCornerShape(40.dp), color = Color.LightGray) {}
            Spacer(Modifier.width(16.dp))
            Column(Modifier.weight(1f)) {
                Text("Hijo Juan", style = MaterialTheme.typography.titleLarge, fontWeight = FontWeight.Bold)
                Text("Cuenta Ahorros **** 4567", style = MaterialTheme.typography.bodyLarge, color = DaviviendaGray)
            }
            Icon(Icons.Default.ChevronRight, null, tint = DaviviendaRed, modifier = Modifier.size(32.dp))
        }
    }
}

@Composable
fun SuccessStep(onFinish: () -> Unit, onUndo: () -> Unit) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Surface(Modifier.size(120.dp), shape = RoundedCornerShape(60.dp), color = DaviviendaSuccess.copy(alpha = 0.1f)) {
            Box(contentAlignment = Alignment.Center) {
                Icon(Icons.Default.CheckCircle, null, Modifier.size(100.dp), tint = DaviviendaSuccess)
            }
        }
        Spacer(Modifier.height(32.dp))
        Text("¡Listo! Tu dinero se envió correctamente", style = MaterialTheme.typography.headlineLarge, textAlign = TextAlign.Center, fontWeight = FontWeight.Black)
        
        Spacer(Modifier.height(48.dp))
        
        GiantActionButton("Volver al inicio", onFinish, icon = Icons.Default.Home)
        Spacer(Modifier.height(24.dp))
        UndoActionCard(onUndo)
    }
}
