package com.react.telink.ble

import android.annotation.SuppressLint
import javax.crypto.Cipher
import javax.crypto.spec.SecretKeySpec

var rangDongEncryptionKey = byteArrayOf(
    0x44, 0x69, 0x67, 0x69, 0x74, 0x61, 0x6C, 0x40, 0x32,
    0x38, 0x31, 0x31, 0x32, 0x38, 0x30, 0x34
)

fun encrypt(plainText: ByteArray?): ByteArray {
    val cipher: Cipher = Cipher.getInstance("AES/ECB/PKCS7Padding")
    val key = SecretKeySpec(rangDongEncryptionKey, "AES")
    cipher.init(Cipher.ENCRYPT_MODE, key)
    return cipher.doFinal(plainText)
}
