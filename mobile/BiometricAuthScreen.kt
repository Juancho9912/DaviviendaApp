package com.davivienda.modosencillo.ui.screens

import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Fingerprint
import androidx.compose.material.icons.filled.Lock
import androidx.compose.material.icons.filled.Shield
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.davivienda.modosencillo.ui.components.GiantActionButton
import com.davivienda.modosencillo.ui.theme.*

@Composable
fun BiometricAuthScreen(
    onAuthSuccess: () -> Unit
) {
    Scaffold(
        topBar = { /* SimpleHeader("Davivienda") */ }
    ) { padding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(padding)
                .padding(24.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center
        ) {
            Surface(
                modifier = Modifier
                    .size(280.dp)
                    .clickable { onAuthSuccess() },
                shape = CircleShape,
                color = Color.White,
                shadowElevation = 8.dp,
                border = androidx.compose.foundation.BorderStroke(4.dp, DaviviendaRed.copy(alpha = 0.1f))
            ) {
                Box(contentAlignment = Alignment.Center) {
                    Icon(
                        imageVector = Icons.Default.Fingerprint,
                        contentDescription = "Toca para usar huella",
                        modifier = Modifier.size(160.dp),
                        tint = DaviviendaRed
                    )
                }
            }

            Spacer(modifier = Modifier.height(48.dp))

            Text(
                text = "Toca aquí para entrar con tu huella.",
                style = MaterialTheme.typography.displayLarge.copy(fontSize = 40.sp),
                textAlign = TextAlign.Center,
                fontWeight = FontWeight.Black
            )

            Spacer(modifier = Modifier.height(24.dp))

            Text(
                text = "No necesitas recordar claves.",
                style = MaterialTheme.typography.titleLarge,
                textAlign = TextAlign.Center,
                color = DaviviendaGray
            )

            Spacer(modifier = Modifier.height(48.dp))

            GiantActionButton(
                text = "Iniciar Sesión Ahora",
                onClick = onAuthSuccess,
                icon = Icons.Default.Lock
            )

            Spacer(modifier = Modifier.height(16.dp))

            OutlinedButton(
                onClick = { /* Clave manual */ },
                modifier = Modifier.fillMaxWidth().heightIn(min = 72.dp),
                shape = RoundedCornerShape(32.dp),
                border = androidx.compose.foundation.BorderStroke(2.dp, DaviviendaOutline.copy(alpha = 0.3f))
            ) {
                Text(
                    text = "Usar mi clave manual",
                    style = MaterialTheme.typography.titleLarge,
                    color = DaviviendaGray
                )
            }

            Spacer(modifier = Modifier.height(48.dp))

            Surface(
                modifier = Modifier.fillMaxWidth(),
                color = DaviviendaTertiary.copy(alpha = 0.05f),
                shape = RoundedCornerShape(40.dp)
            ) {
                Row(
                    modifier = Modifier.padding(24.dp),
                    verticalAlignment = Alignment.Top
                ) {
                    Icon(
                        imageVector = Icons.Default.Shield,
                        contentDescription = null,
                        tint = DaviviendaTertiary,
                        modifier = Modifier.size(40.dp)
                    )
                    Spacer(modifier = Modifier.width(16.dp))
                    Column {
                        Text(
                            text = "Tu seguridad es primero",
                            style = MaterialTheme.typography.titleLarge,
                            color = DaviviendaTertiary
                        )
                        Text(
                            text = "Solo tú puedes acceder con tu huella dactilar. Es rápido, seguro y privado.",
                            style = MaterialTheme.typography.bodyLarge,
                            color = DaviviendaGray
                        )
                    }
                }
            }
        }
    }
}
