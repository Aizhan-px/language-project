import React, {useState} from 'react'
import TableRow from './TableRow'


function Table({ wordsData }) {

    return (
        <table>
            <thead>
            <tr>
                <th>id</th>
                <th>english</th>
                <th>transcription</th>
                <th>russian</th>
                <th>Edit</th>
            </tr>
            </thead>

            <tbody>
            {wordsData.map((word) => (
                <TableRow key={word.id} wordData={word} />
            ))}
            </tbody>
        </table>
    );
}

export default Table;

