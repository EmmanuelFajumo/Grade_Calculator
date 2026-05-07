document.write('<div class="container-fluid my-5">')
            document.write('<div class="row">')


                document.write('<div class="col-md-8 offset-md-2 card" style="min-height:500px";>  ')
                    document.write('<table class="table table-striped table-bordered mt-4" width="100%"> <thead>   <tr>  <th> Subject </th>    <th > Score </th>    <th > Grade </th> </tr>   </thead>   <tbody> <tr> <td> Engish </td>     <td> <input type="number" id="eng" class="col-8" style="height:40px; width:90%; border:0.5px solid #D3D3D3;"> </td>     <td> <p id="englGrade">  </p> </td>   </tr>     <tr> <td> Mathematics </td>     <td> <input type="number" id="mat" class="col-8" style="height:40px; width:90%; border:0.5px solid #D3D3D3;"> </td>     <td> <p id="matGrade">  </p> </td>   </tr>    <tr> <td> Chemisty </td>     <td> <input type="number" id="che" class="col-8" style="height:40px; width:90%; border:0.5px solid #D3D3D3;"> </td>     <td> <p id="cheGrade">  </p> </td>   </tr>                     <tr> <td> Biology </td>     <td> <input type="number" id="bio" class="col-8" style="height:40px; width:90%; border:0.5px solid #D3D3D3;"> </td>     <td> <p id="bioGrade">  </p> </td>   </tr>                             <tr> <td> French </td>     <td> <input type="number" id="fre" class="col-8 " style="height:40px; width:90%; border:0.5px solid #D3D3D3;"> </td>     <td> <p id="freGrade">  </p> </td>  </tr>                          <tr> <td colspan="3"> <button type="button" class="btn btn-lg btn-success" onclick=" getResult();"> Check Result </button></td> </tr>                         <tr class="my-4"> <td> <strong> TOTAL </strong> </td>     <td colspan="2">  <h4 id="totalScore"> --- </h3> </td>    </tr>                                   <tr class="my-4"> <td> <strong> Average </strong> </td>     <td colspan="2">  <h4 id="averagescore"> --- </h3> </td>    </tr>  </tbody>  </table>')

                    // document.write('<button type="button" class="btn btn-lg btn-success" onclick=" getResult();"> Check Grade </button>')
                document.write('</div>') 
                
                document.write('<div class="col-md-8 offset-md-2 card" id="failedBg" style="min-height:100px; background-color:lightgrey;color:black">  ')
                    document.write('<div class="row py-5" height="100%"; >')


                        document.write('<div class="col-md-4" height="100%";> ')
                                document.write('<h4> Remarks: </h4>')
                        document.write('</div>')

                        document.write('<div class="col-md-5">')
                            document.write('<h4 id="remarks"> --- </h4>')
                        document.write('</div>')

                        document.write('<div class="col-md-3" id="image">     ')
                        
                        document.write('</div>')



                    document.write('</div>')
                document.write('</div>') 

            document.write('</div>')   
        document.write('</div>')

        function getResult(){
            
            var mathsScore = document.getElementById('mat').value;
            var engScore = document.getElementById('eng').value;
            var cheScore = document.getElementById('che').value;
            var bioScore = document.getElementById('bio').value;
            var freScore = document.getElementById('fre').value;
            var scoreTotal = parseInt(mathsScore) + parseInt(engScore) + parseInt(cheScore) + parseInt(bioScore) + parseInt(freScore);
            var average =Number(scoreTotal) / 5;

            function Condition(scorer, grade){
                switch(true){
                    case (Number(scorer) < 40): document.getElementById(grade).innerHTML = 'F';
                    break;

                    case (Number(scorer) >=40 && Number(scorer) < 45  ):document.getElementById(grade).innerHTML = 'E';
                    break;

                    case (Number(scorer) >= 45 && Number(scorer) < 50): document.getElementById(grade).innerHTML = 'D';
                    break;

                    case (Number(scorer) >= 50 &&  Number(scorer) < 60): document.getElementById(grade).innerHTML = 'C';
                    break;

                    case (Number(scorer) >= 60 && Number(scorer) < 70): document.getElementById(grade).innerHTML = 'B';
                    break;

                    case (Number(scorer) >= 70): document.getElementById(grade).innerHTML  = 'A';
                    break;
                }
            }


                Condition(engScore, 'englGrade'); 
                Condition(mathsScore, 'matGrade');
                Condition(cheScore, 'cheGrade');
                Condition(bioScore, 'bioGrade');
                Condition(freScore, 'freGrade');
           
            function summation(){
                document.getElementById('totalScore').innerHTML = scoreTotal;
            }
            function averageScore(){
                document.getElementById('averagescore').innerHTML = average;
                if(average >= 50){
                    document.getElementById('remarks').innerHTML = "PASSED <br> An excellent result. Keep it up!";
                    document.getElementById('failedBg').style = "background-color:green; color:white;";
                    document.getElementById('image').innerHTML = '<img src="like.png" class="img-fluid" >';
                }else{
                    document.getElementById('remarks').innerHTML = "FAILED! <br> You don't have a future here. ";
                    document.getElementById('failedBg').style = "background-color:red; color:dark;";
                    document.getElementById('image').innerHTML = '<img src="sad-face.png" class="img-fluid" >';

                }
            }
         summation();
         averageScore();

        }   